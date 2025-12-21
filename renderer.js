const { ipcRenderer } = require('electron');
const path = require('path');

let apps = [];
let settings = { iconSize: 60, opacity: 95 };
let isDraggingWindow = false;
let startX, startY;

// 초기화
async function init() {
  apps = await ipcRenderer.invoke('get-apps');
  settings = await ipcRenderer.invoke('get-settings');
  renderApps();
  setupEventListeners();
  setupDragAndDrop();
}

// 앱 목록 렌더링
function renderApps() {
  const container = document.getElementById('apps-container');
  container.innerHTML = '';
  
  if (apps.length === 0) {
    container.innerHTML = '<div class="empty-state">📱 앱을 드래그하거나 버튼을 눌러 추가하세요</div>';
  } else {
    apps.forEach((app, index) => {
      const item = document.createElement('div');
      item.className = 'app-item';
      
      const icon = document.createElement('div');
      icon.className = 'app-icon';
      icon.style.width = `${settings.iconSize}px`;
      icon.style.height = `${settings.iconSize}px`;
      
      if (app.icon && app.icon.startsWith('data:image')) {
        icon.style.backgroundImage = `url(${app.icon})`;
        icon.style.backgroundSize = 'cover';
      } else {
        icon.textContent = app.icon || '📱';
        icon.classList.add('emoji');
      }
      
      const name = document.createElement('div');
      name.className = 'app-name';
      name.textContent = app.name;
      
      item.appendChild(icon);
      item.appendChild(name);
      
      item.onclick = () => ipcRenderer.invoke('open-app', app.path);
      item.oncontextmenu = (e) => {
        e.preventDefault();
        showContextMenu(e.clientX, e.clientY, index);
      };
      
      container.appendChild(item);
    });
  }
  
  const main = document.getElementById('launcher-container');
  main.style.background = `rgba(30, 30, 30, ${settings.opacity / 100})`;
}

// 🛡️ 드래그앤드롭 로직 및 시각적 피드백(파란 점선)
function setupDragAndDrop() {
  const body = document.body;
  const dropZone = document.getElementById('drop-zone');

  // 1. 드래그가 시작되었을 때 파란 점선 표시
  body.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = 'copy';
    dropZone.classList.add('active'); // CSS에서 파란 점선 표시
  });

  // 2. 드래그가 영역을 벗어났을 때 파란 점선 숨김
  body.addEventListener('dragleave', (e) => {
    e.preventDefault();
    e.stopPropagation();
    // 실제 영역을 완전히 벗어났는지 체크
    if (e.target === body || e.target === dropZone) {
      dropZone.classList.remove('active');
    }
  });

  // 3. 파일을 드롭했을 때 처리 및 영역 숨김
  body.addEventListener('drop', async (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropZone.classList.remove('active');

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      for (const file of files) {
        const filePath = file.path;
        const ext = path.extname(filePath).toLowerCase();
        if (ext === '.exe' || ext === '.lnk') {
          await addApp(filePath);
        }
      }
    }
  });
}

// 앱 추가 공통 함수
async function addApp(appPath) {
  const name = path.basename(appPath, path.extname(appPath));
  if (apps.some(a => a.path === appPath)) {
    showToast('⚠️ 이미 추가된 앱입니다.');
    return;
  }
  const icon = await ipcRenderer.invoke('extract-icon', appPath);
  apps.push({ name, path: appPath, icon: icon || '📱' });
  await ipcRenderer.invoke('save-apps', apps);
  renderApps();
  showToast(`✅ ${name} 추가됨`);
}

// 토스트 메시지
function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => container.removeChild(toast), 500);
  }, 2500);
}

// 이벤트 리스너 설정
function setupEventListeners() {
  // 닫기 버튼 (✕) - 명시적으로 이벤트 등록 확인
  const closeBtn = document.getElementById('btn-close');
  if (closeBtn) {
    closeBtn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      ipcRenderer.invoke('hide-window');
    };
  }

  // 📱 앱 추가 버튼
  document.getElementById('btn-add-app').onclick = async () => {
    const appPath = await ipcRenderer.invoke('select-app');
    if (appPath) await addApp(appPath);
  };
  
  // 🌐 URL 추가 버튼
  document.getElementById('btn-add-url').onclick = () => document.getElementById('url-modal').classList.add('show');
  document.getElementById('btn-cancel-url').onclick = () => document.getElementById('url-modal').classList.remove('show');
  document.getElementById('btn-save-url').onclick = async () => {
    const name = document.getElementById('url-name').value.trim();
    const url = document.getElementById('url-path').value.trim();
    if (name && url) {
      apps.push({ name, path: url, icon: '🌐' });
      await ipcRenderer.invoke('save-apps', apps);
      renderApps();
      document.getElementById('url-modal').classList.remove('show');
      showToast(`✅ ${name} 웹사이트 추가됨`);
    }
  };

  // 투명도/크기 조절 버튼
  document.getElementById('btn-size-plus').onclick = () => adjustSize(5);
  document.getElementById('btn-size-minus').onclick = () => adjustSize(-5);
  document.getElementById('btn-opacity-plus').onclick = () => adjustOpacity(5);
  document.getElementById('btn-opacity-minus').onclick = () => adjustOpacity(-5);

  // 🛡️ ESC 키로 창 닫기 추가
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const urlModal = document.getElementById('url-modal');
      if (urlModal.classList.contains('show')) {
        urlModal.classList.remove('show');
      } else {
        ipcRenderer.invoke('hide-window');
      }
    }
  });

  // 창 이동 (⋮⋮ 드래그)
  const handle = document.getElementById('drag-handle');
  handle.addEventListener('mousedown', (e) => {
    if (e.target.closest('button')) return;
    isDraggingWindow = true;
    startX = e.screenX;
    startY = e.screenY;
  });

  window.addEventListener('mousemove', async (e) => {
    if (isDraggingWindow) {
      const deltaX = e.screenX - startX;
      const deltaY = e.screenY - startY;
      const moved = await ipcRenderer.invoke('move-window', deltaX, deltaY);
      if (moved) {
        startX = e.screenX;
        startY = e.screenY;
      }
    }
  });

  window.addEventListener('mouseup', () => { isDraggingWindow = false; });
}

// 우클릭 컨텍스트 메뉴
function showContextMenu(x, y, index) {
  const menu = document.getElementById('context-menu');
  menu.style.left = `${x}px`;
  menu.style.top = `${y}px`;
  menu.classList.add('show');
  
  document.getElementById('menu-delete').onclick = async () => {
    apps.splice(index, 1);
    await ipcRenderer.invoke('save-apps', apps);
    renderApps();
    menu.classList.remove('show');
  };
}

document.addEventListener('mousedown', (e) => {
  if (!e.target.closest('.context-menu')) {
    document.getElementById('context-menu').classList.remove('show');
  }
});

async function adjustSize(delta) {
  settings.iconSize = Math.max(30, Math.min(120, settings.iconSize + delta));
  await ipcRenderer.invoke('save-settings', settings);
  renderApps();
}

async function adjustOpacity(delta) {
  settings.opacity = Math.max(20, Math.min(100, settings.opacity + delta));
  await ipcRenderer.invoke('save-settings', settings);
  renderApps();
}

init();
