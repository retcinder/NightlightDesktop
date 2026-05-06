const { app, BrowserWindow, shell } = require('electron');
const path = require('path');

function createWindow() {
  // This wasn't defined for me. Is that concerning?
  const isLinux = process.platform === "linux";

  // Loop through CLI arguments. Skip at least the first one, since thats the executable.
  for (var argIterator = 1; argIterator < process.argv.length; argIterator++) {
    var argStr = process.argv[argIterator];

    if (argStr === "main.js")
      continue;

    // Executable (desktop) name overriding (WM_CLASS)
    if (argStr.startsWith("--class")) {
      var split = argStr.split("=", 2);

      if (split && split.length > 1 && split[1] !== "") {
        var newClassName = split[1];

        app.setName(newClassName);

        if (isLinux) {
          app.setDesktopName(newClassName);
        }
      }
    }
  }

  // Add default class name when invoking Nightlight via electron
  if (app.getName() === "Electron") {
    app.setName("Nightlight");

    if (isLinux) {
      app.setDesktopName("nightlight");
    }
  }

  const mainWindow = new BrowserWindow({
    x: 0,
    y: 0,
    show: false,
    icon: path.join(__dirname, 'builds/icons/64x64.png'),
    backgroundColor: "#1c1622",
    frame: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    }
  });

  // Immediately maximise, as opposed to hoping the primary display's size is suitable (on Linux, it's never suitable due to DE differences)
  mainWindow.maximize();
  mainWindow.show();

  mainWindow.removeMenu();
  mainWindow.loadURL('https://nightlightapp.net/home', {userAgent: "nightlightdesktop/1.0/linux"});

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (isInternal(url)) {
      return { action: 'allow' };
    }

    shell.openExternal(url);
    return { action: 'deny' };
  });
}

function isInternal(url) {
  return url.startsWith('https://nightlightapp.net/');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
