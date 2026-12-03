const { app, BrowserWindow } = require('electron');

const windowStateKeeper = require('electron-window-state');

function createWindow() {
  let mainWindowState = windowStateKeeper({
    defaultWidth: 450,
    defaultHeight: 600
  });

  const mainWindow = new BrowserWindow({
    x: mainWindowState.x,
    y: mainWindowState.y,
    width: mainWindowState.width,
    height: mainWindowState.height,
    autoHideMenuBar: true,
    icon: __dirname + '/icon.png',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  mainWindowState.manage(mainWindow);

  mainWindow.loadURL('https://memo.silverruler.xyz:2096');
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});
