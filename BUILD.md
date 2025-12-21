# myLauncher 빌드 가이드

## 실행 파일(.exe) 만들기

### 1. 빌드 실행

```bash
npm run build
```

### 2. 생성된 파일 위치

빌드가 완료되면 `dist` 폴더에 다음 파일들이 생성됩니다:

- `my-launcher-1.0.0-win.exe` - 설치 프로그램 (NSIS)
- `win-unpacked/` - 설치하지 않고 바로 실행 가능한 버전

### 3. 실행 파일 사용

**설치 버전:**
1. `my-launcher-1.0.0-win.exe` 실행
2. 설치 위치 선택
3. 설치 완료 후 자동 실행

**Portable 버전:**
1. `dist/win-unpacked/my-launcher.exe` 직접 실행
2. 설치 없이 바로 사용 가능

### 4. 시작 프로그램 등록

**설치 버전:**
- 설치 후 시작 메뉴에서 찾아서 우클릭 → "시작 프로그램에 추가"

**개발 버전:**
- `register-startup.bat` 실행

## 빌드 설정 커스터마이징

`package.json`의 `build` 섹션 수정:

```json
"build": {
  "appId": "com.mylauncher.app",
  "productName": "myLauncher",
  "win": {
    "target": ["nsis", "portable"],
    "icon": "assets/icon.ico"
  }
}
```

## 아이콘 변경

1. `.ico` 파일 준비 (256x256 권장)
2. `assets/icon.ico` 에 저장
3. `package.json`에서 경로 확인
4. 다시 빌드

## 배포

빌드된 `.exe` 파일을:
- USB에 복사하여 배포
- 네트워크 공유 폴더에 업로드
- 클라우드 스토리지에 업로드

## 문제 해결

**빌드 실패 시:**
```bash
# 캐시 삭제
npm cache clean --force

# node_modules 삭제 후 재설치
rmdir /s /q node_modules
npm install

# 다시 빌드
npm run build
```

**아이콘이 안 보일 때:**
- ICO 형식 확인
- 경로가 정확한지 확인
- PNG → ICO 변환 도구 사용

