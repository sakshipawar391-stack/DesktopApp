const { app, BrowserWindow, ipcMain } =
 require('electron');

function createWindow() 
{
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: true
    }

  })

  win.loadFile(Path.join(__dirname,'Match','match1.html'));
  
}
app.whenReady().then(createWindow)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate',()=> {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});






