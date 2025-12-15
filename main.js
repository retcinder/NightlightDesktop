const { app, BrowserWindow, screen, shell } = require('electron');
const path = require('path');

function createWindow() {
  const { width, height } = screen.getPrimaryDisplay().size;

  const mainWindow = new BrowserWindow({
    x: 0,
    y: 0,
    width,
    height,
    icon: path.join(__dirname, 'builds/icons/64x64.png'),
    backgroundColor: "#1c1622",
    frame: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    }
  });

  mainWindow.removeMenu();
  mainWindow.loadURL('https://night-light.cz/home', {userAgent: "nightlightdesktop/1.0/linux"});

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (isInternal(url)) {
      return { action: 'allow' };
    }

    shell.openExternal(url);
    return { action: 'deny' };
  });
}

function isInternal(url) {
  return url.startsWith('https://night-light.cz');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
