const { app, BrowserWindow, screen, shell } = require('electron');
const path = require('path');

function createWindow() {

  const mainScreen = screen.getPrimaryDisplay();
  const dimensions = mainScreen.size;

  let mainWindow = new BrowserWindow({
    x: 0,
    y: 0,
    width: dimensions.width,
    height: dimensions.height,
    icon: path.join(__dirname, 'builds/icons/64x64.png'),
    backgroundColor: "#1c1622",
    frame: true,
    webPreferences: {
      nativeWindowOpen: true,
      nodeIntegration: false,
      contextIsolation: true,
      userAgent: 'nightlightdesktop/1.0/linux'
    }
  });

  mainWindow.removeMenu();
  mainWindow.loadURL('https://night-light.cz/home');

  const win = new BrowserWindow();
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isExternal()) {
      return { action: 'allow' };
    }
    shell.openExternal(url);
    return { action: 'deny' };
  });
}

function isExternal(url) {
  return url.startsWith('https://night-light.cz');
}


app.whenReady().then(() => {
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
