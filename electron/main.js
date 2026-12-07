
import { app, BrowserWindow } from "electron";

function createWindow() {
    const mainWindow = new BrowserWindow({
        width: 1100,
        height: 750,
        minWidth: 800,
        minHeight: 500,
        title: "NKWmedia",

        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            sandbox: true
        }
    });

    const isDev = !app.isPackaged &&
    app.commandLine.hasSwitch("dev");

    if (isDev) {
        mainWindow.loadURL("http://127.0.0.1:5173");
    } else {
        mainWindow.loadFile("dist/index.html");
    }
    }

app.whenReady().then(() => {
    createWindow();
});

app.on("window-all-closed", () => {
    app.quit();
});
