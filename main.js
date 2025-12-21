const { app, BrowserWindow, globalShortcut, ipcMain, shell } = require('electron');
const path = require('path');
const fs = require('fs');
const Store = require('electron-store');

// 앱 이름 설정 (데이터 보존을 위해 기존 이름 유지)
app.name = 'myLauncher';

const store = new Store();
let mainWindow = null;

function createWindow() {
  const savedSize = store.get('windowSize', { width: 800, height: 120 });
  const savedPosition = store.get('windowPosition');
  
  mainWindow = new BrowserWindow({
    width: savedSize.width,
    height: savedSize.height,
    minWidth: 400,
    minHeight: 100,
    maxWidth: 1600,
    maxHeight: 400,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    skipTaskbar: true,
    resizable: true, // 경계 드래그 리사이즈 활성화
    show: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  mainWindow.loadFile('index.html');
  
  const { screen } = require('electron');
  const primaryDisplay = screen.getPrimaryDisplay();
  const { width: screenWidth, height: screenHeight } = primaryDisplay.workAreaSize;
  
  if (savedPosition && savedPosition.x !== undefined) {
    mainWindow.setPosition(
      Math.max(0, Math.min(savedPosition.x, screenWidth - savedSize.width)),
      Math.max(0, Math.min(savedPosition.y, screenHeight - savedSize.height))
    );
  } else {
    mainWindow.center();
  }

  // 크기 및 위치 변경 시 자동 저장
  mainWindow.on('resize', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      const [width, height] = mainWindow.getSize();
      store.set('windowSize', { width, height });
    }
  });

  mainWindow.on('move', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      const [x, y] = mainWindow.getPosition();
      store.set('windowPosition', { x, y });
    }
  });
}

app.whenReady().then(() => {
  createWindow();

  const toggleWindow = () => {
    if (mainWindow) {
      if (mainWindow.isVisible()) {
        mainWindow.hide();
      } else {
        mainWindow.show();
        mainWindow.focus();
      }
    }
  };

  // 안정적인 전역 단축키 등록
  globalShortcut.register('Alt+`', toggleWindow);
  globalShortcut.register('CommandOrControl+`', toggleWindow);
  
  console.log('🎹 myLauncher (v2.6/2.7 Stable) started');
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});

// --- 검증된 IPC 핸들러 ---
ipcMain.handle('get-apps', () => store.get('apps', []));
ipcMain.handle('save-apps', (event, apps) => {
  store.set('apps', apps);
  return true;
});

ipcMain.handle('get-settings', () => store.get('settings', {
  iconSize: 60,
  opacity: 95
}));

ipcMain.handle('save-settings', (event, settings) => {
  store.set('settings', settings);
  return true;
});

ipcMain.handle('open-app', (event, appPath) => {
  try {
    if (appPath.startsWith('http')) {
      shell.openExternal(appPath);
    } else {
      shell.openPath(appPath);
    }
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('hide-window', () => { if (mainWindow) mainWindow.hide(); });

ipcMain.handle('move-window', (event, deltaX, deltaY) => {
  if (mainWindow && !mainWindow.isDestroyed()) {
    const [x, y] = mainWindow.getPosition();
    mainWindow.setPosition(x + deltaX, y + deltaY);
    return true;
  }
  return false;
});

ipcMain.handle('select-app', async () => {
  const { dialog } = require('electron');
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openFile'],
    filters: [{ name: 'Applications', extensions: ['exe', 'lnk'] }]
  });
  return (!result.canceled && result.filePaths.length > 0) ? result.filePaths[0] : null;
});

ipcMain.handle('extract-icon', async (event, appPath) => {
  try {
    const icon = await app.getFileIcon(appPath, { size: 'large' });
    return (icon && !icon.isEmpty()) ? icon.toDataURL() : null;
  } catch (error) {
    return null;
  }
});
