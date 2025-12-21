const fs = require('fs');
const path = require('path');

// 예제 앱 데이터 생성
const exampleApps = [
  {
    name: 'Google',
    path: 'https://www.google.com',
    icon: '🌐'
  },
  {
    name: '메모장',
    path: 'notepad',
    icon: '📝'
  },
  {
    name: '계산기',
    path: 'calc:',
    icon: '🔢'
  },
  {
    name: 'GitHub',
    path: 'https://github.com',
    icon: '💻'
  },
  {
    name: 'YouTube',
    path: 'https://www.youtube.com',
    icon: '🎬'
  }
];

const exampleSettings = {
  iconSize: 60,
  windowWidth: 800
};

// electron-store가 사용하는 경로
const userDataPath = process.env.APPDATA || 
  (process.platform == 'darwin' ? process.env.HOME + '/Library/Preferences' : process.env.HOME + "/.local/share");

const configDir = path.join(userDataPath, 'my-launcher');
const configFile = path.join(configDir, 'config.json');

console.log('설정 파일 경로:', configFile);

// 디렉토리가 없으면 생성
if (!fs.existsSync(configDir)) {
  fs.mkdirSync(configDir, { recursive: true });
  console.log('설정 디렉토리 생성됨:', configDir);
}

// 설정 파일이 이미 있는지 확인
if (fs.existsSync(configFile)) {
  console.log('기존 설정 파일이 있습니다. 덮어쓰려면 파일을 삭제하고 다시 실행하세요.');
  console.log('현재 설정:', JSON.parse(fs.readFileSync(configFile, 'utf8')));
} else {
  // 설정 파일 생성
  const config = {
    apps: exampleApps,
    settings: exampleSettings
  };
  
  fs.writeFileSync(configFile, JSON.stringify(config, null, 2));
  console.log('✅ 예제 설정이 생성되었습니다!');
  console.log('- 앱 개수:', exampleApps.length);
  console.log('- 앱 목록:', exampleApps.map(a => a.name).join(', '));
}

