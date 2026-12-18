// Solana Nesting · programa de escritorio (Electron)
const { app, BrowserWindow, ipcMain, dialog, Menu, shell } = require('electron');
const path = require('path');
const fs = require('fs');

// Los datos viven en Documentos\Solana Nesting\registro.json: las actualizaciones nunca los tocan.
const dataDir = () => path.join(app.getPath('documents'), 'Solana Nesting');
const dbFile = () => path.join(dataDir(), 'registro.json');

ipcMain.on('db-load', (e) => {
  try { e.returnValue = fs.readFileSync(dbFile(), 'utf8'); } catch (x) { e.returnValue = ''; }
});
ipcMain.on('db-save', (e, txt) => {
  try {
    fs.mkdirSync(dataDir(), { recursive: true });
    const f = dbFile(), tmp = f + '.tmp';
    fs.writeFileSync(tmp, String(txt));
    if (fs.existsSync(f)) fs.copyFileSync(f, f + '.bak');
    fs.renameSync(tmp, f);
    e.returnValue = true;
  } catch (x) { e.returnValue = false; }
});
ipcMain.on('open-data', () => { fs.mkdirSync(dataDir(), { recursive: true }); shell.openPath(dataDir()); });

let win = null;
function createWindow() {
  win = new BrowserWindow({
    width: 1400, height: 900, minWidth: 900, minHeight: 600,
    title: 'Solana Nesting',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false }
  });
  Menu.setApplicationMenu(null);
  win.setMenuBarVisibility(false);
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
}

function buscarActualizacion() {
  if (!app.isPackaged) return;
  let autoUpdater;
  try { ({ autoUpdater } = require('electron-updater')); } catch (e) { return; }
  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.on('error', () => {}); // sin internet: se sigue usando la versión instalada
  autoUpdater.on('update-downloaded', (info) => {
    dialog.showMessageBox(win, {
      type: 'info', buttons: ['Reiniciar y actualizar', 'Más tarde'], defaultId: 0, cancelId: 1,
      title: 'Solana Nesting',
      message: 'Hay una versión nueva (' + info.version + ').',
      detail: 'Se instala reemplazando los archivos viejos. Tus obras, cortes y pedidos no se tocan.'
    }).then((r) => { if (r.response === 0) autoUpdater.quitAndInstall(); });
  });
  autoUpdater.checkForUpdates().catch(() => {});
}

if (!app.requestSingleInstanceLock()) { app.quit(); }
else {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.whenReady().then(() => { createWindow(); buscarActualizacion(); });
  app.on('window-all-closed', () => app.quit());
}
