const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const titles = {overview:'Overview',manual:'Manual',ai:'AI',content:'Content',media:'Media',apis:'API Manager',watermark:'Watermark',pairing:'Pairing'};

function openPage(name) {
  $$('.page').forEach((el) => el.classList.toggle('active', el.id === 'page-' + name));
  $$('.nav-item').forEach((el) => el.classList.toggle('active', el.dataset.page === name));
  $('#page-title').textContent = titles[name] || 'Dashboard';
}
$$('[data-page]').forEach((btn) => btn.addEventListener('click', () => openPage(btn.dataset.page)));
$$('[data-open]').forEach((btn) => btn.addEventListener('click', () => openPage(btn.dataset.open)));

async function loadSettings() {
  try {
    const response = await fetch('/api/settings');
    const data = await response.json();
    for (const [mode, enabled] of Object.entries(data.modes || {})) {
      const input = document.querySelector('[data-mode="' + mode + '"]');
      if (input) input.checked = !!enabled;
      updateModeStatus(mode, !!enabled);
    }
    $('#watermark-text').value = data.watermark || '';
    $('#watermark-preview').textContent = data.watermark || 'Your watermark';
  } catch {}
}
function updateModeStatus(mode, enabled) {
  const pill = $('#status-' + mode);
  if (!pill) return;
  pill.textContent = enabled ? 'STARTED' : 'STOPPED';
  pill.classList.toggle('on', enabled);
  pill.classList.toggle('off', !enabled);
}
$$('[data-mode]').forEach((input) => input.addEventListener('change', async () => {
  const mode = input.dataset.mode;
  try {
    const response = await fetch('/api/modes/' + mode, {
      method: 'PATCH', headers: {'Content-Type':'application/json'},
      body: JSON.stringify({enabled: input.checked})
    });
    if (!response.ok) throw new Error('Could not save mode state');
    updateModeStatus(mode, input.checked);
  } catch (error) {
    input.checked = !input.checked;
    alert(error.message);
  }
}));

$('#save-watermark').addEventListener('click', async () => {
  const text = $('#watermark-text').value.trim();
  const response = await fetch('/api/watermark', {method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({text})});
  const result = await response.json();
  $('#watermark-preview').textContent = result.watermark || 'Your watermark';
  $('#watermark-note').textContent = 'Watermark setting saved.';
});
$('#watermark-text').addEventListener('input', () => $('#watermark-preview').textContent = $('#watermark-text').value || 'Your watermark');

$('#shayari-file').addEventListener('change', async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  $('#txt-info').textContent = file.name + ' selected · ' + Math.round(file.size / 1024) + ' KB';
  $('#manual-text').value = await file.text();
});
$('#manual-photos').addEventListener('change', (e) => $('#manual-photo-info').textContent = e.target.files.length + ' photo(s) selected.');
$('#content-photos').addEventListener('change', (e) => $('#content-photos').parentElement.insertAdjacentHTML('afterend', '<p class="small muted">' + e.target.files.length + ' content photo(s) selected.</p>'));
$('#media-files').addEventListener('change', (e) => $('#media-info').textContent = e.target.files.length + ' media file(s) selected.');

$('#save-manual-text').addEventListener('click', () => {
  const value = $('#manual-text').value.trim();
  $('#txt-info').textContent = value ? 'Content loaded in this screen. Server-side import is the next implementation step.' : 'Add content first.';
});

async function refreshWhatsApp() {
  try {
    const response = await fetch('/api/whatsapp/status');
    const data = await response.json();
    const connected = !!data.connected;
    $('#wa-top-status').textContent = connected ? 'WhatsApp connected' : 'WhatsApp ' + (data.state || 'disconnected');
    $('#wa-pill').textContent = connected ? 'CONNECTED' : 'DISCONNECTED';
    $('#wa-pill').className = 'pill ' + (connected ? 'on' : 'off');
    $('#pair-status').textContent = connected ? 'CONNECTED' : 'DISCONNECTED';
    $('#pair-status').className = 'pill ' + (connected ? 'on' : 'off');
    $('#wa-detail').textContent = connected ? 'Connected number: ' + (data.phone || 'linked device') : (data.lastError || 'Pair a number to connect WhatsApp.');
    $('#wa-profile-name').textContent = connected ? (data.name || 'WhatsApp account') : 'Not connected';
    $('#wa-profile-number').textContent = connected ? '+' + (data.phone || '') : 'Connect WhatsApp to view account details.';
    $('#wa-profile-state').textContent = connected ? '● CONNECTED' : '● DISCONNECTED';
    $('#wa-profile-state').classList.toggle('connected', connected);
    $('#wa-profile-type').textContent = connected ? 'Linked WhatsApp account' : 'Account details';
    const profilePic = $('#wa-profile-pic');
    const fallback = $('#wa-profile-fallback');
    if (connected && data.profilePic) { profilePic.src = data.profilePic; profilePic.hidden = false; fallback.hidden = true; }
    else { profilePic.hidden = true; profilePic.removeAttribute('src'); fallback.hidden = false; }
  } catch {}
}
$('#request-code').addEventListener('click', async () => {
  const phone = $('#phone-number').value.trim();
  $('#pair-message').textContent = 'Requesting pairing code…';
  $('#pair-code').hidden = true;
  try {
    const response = await fetch('/api/whatsapp/pair', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({phone})});
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Pairing failed');
    $('#pair-code').textContent = result.code;
    $('#pair-code').hidden = false;
    $('#pair-message').textContent = result.message;
  } catch (error) {
    $('#pair-message').textContent = error.message;
  }
});
$('#disconnect-wa').addEventListener('click', async () => {
  if (!confirm('Disconnect the currently linked WhatsApp account?')) return;
  await fetch('/api/whatsapp/disconnect', {method:'POST'});
  await refreshWhatsApp();
});
$('#add-api').addEventListener('click', () => {
  $('#api-note').textContent = 'API-key vault and provider verification are not connected yet. Do not paste a production secret into this starter screen.';
});

loadSettings();
refreshWhatsApp();
setInterval(refreshWhatsApp, 5000);