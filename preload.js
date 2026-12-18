const { contextBridge, ipcRenderer } = require('electron');
let version = '';
try { version = require('./package.json').version; } catch (e) {}
contextBridge.exposeInMainWorld('nestFS', {
  version,
  load: () => ipcRenderer.sendSync('db-load'),
  save: (txt) => ipcRenderer.sendSync('db-save', txt),
  openData: () => ipcRenderer.send('open-data')
});
