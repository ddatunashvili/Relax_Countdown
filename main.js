const { app, BrowserWindow } = require('electron');
const path = require('path');
const fs = require('fs');

const POS_FILE = path.join(app.getPath('appData'), 'BreakReminder_window_pos.json');

function createWindow() {
  let x, y;

  if (fs.existsSync(POS_FILE)) {
    try {
      const pos = JSON.parse(fs.readFileSync(POS_FILE));
      x = pos.x;
      y = pos.y;
    } catch {}
  }

  const win = new BrowserWindow({
    width: 800,
    height: 600,
    x: x,
    y: y,
    alwaysOnTop: true,
    resizable: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  win.loadFile('index.html');
 win.removeMenu()
  win.on('close', () => {
    const bounds = win.getBounds();
    fs.writeFileSync(POS_FILE, JSON.stringify({ x: bounds.x, y: bounds.y }));
  });
}

app.whenReady().then(() => createWindow());

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
