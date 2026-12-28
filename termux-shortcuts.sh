#!/data/data/com.termux/files/usr/bin/bash
# PRADEEP-KMT-123 Termux shortcuts
# Load once with: source ./termux-shortcuts.sh
# Then run: install-kmt-shortcuts

export BOT_DIR="${BOT_DIR:-$HOME/Pradeep-Kmt-Bot/PRADEEP-KMT-123}"
export BOT_LOG="${BOT_LOG:-$BOT_DIR/logs/termux.log}"

kmt_b() {
  cd "$BOT_DIR" || return 1
  mkdir -p "$BOT_DIR/logs"
  echo "[KMT] Starting bot..."
  npm start 2>&1 | tee -a "$BOT_LOG"
}

kmt_s() {
  curl -fsS http://127.0.0.1:3000/api/whatsapp/status || echo "Dashboard/status endpoint unavailable"
  echo
}

kmt_r() {
  local pid
  pid="$(pgrep -f "$BOT_DIR/server.js" | head -n 1)"
  if [ -n "$pid" ]; then
    kill "$pid" 2>/dev/null || true
    sleep 2
  fi
  kmt_b
}

kmt_u() {
  cd "$BOT_DIR" || return 1
  git pull origin main && npm install && node --check server.js
}

kmt_l() {
  mkdir -p "$BOT_DIR/logs"
  touch "$BOT_LOG"
  tail -n 80 -f "$BOT_LOG"
}

kmt_x() {
  local pids
  pids="$(pgrep -f "$BOT_DIR/server.js")"
  if [ -n "$pids" ]; then
    echo "$pids" | xargs -r kill
    echo "[KMT] Bot stopped."
  else
    echo "[KMT] Bot is not running."
  fi
}

install-kmt-shortcuts() {
  local source_line='[ -f "$HOME/Pradeep-Kmt-Bot/PRADEEP-KMT-123/termux-shortcuts.sh" ] && source "$HOME/Pradeep-Kmt-Bot/PRADEEP-KMT-123/termux-shortcuts.sh"'
  touch "$HOME/.bashrc"
  grep -Fqx "$source_line" "$HOME/.bashrc" || printf '\n%s\n' "$source_line" >> "$HOME/.bashrc"
  echo "[KMT] Shortcuts installed. Open a new Termux session or run: source ~/.bashrc"
}

# Requested one-letter commands
alias b='kmt_b'
alias s='kmt_s'
alias r='kmt_r'
alias u='kmt_u'
alias l='kmt_l'
alias x='kmt_x'
