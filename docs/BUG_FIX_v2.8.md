# myLauncher 버그 수정 v2.8

## 날짜: 2024-12-21

## 문제점

사용자가 보고한 문제:
1. ⭐ 버튼 클릭 시 아무 표시 없음
2. 화면 이동만 되고 런처가 멈춤
3. X, Ctrl+~, ESC로도 종료 안 됨

## 원인

1. **패키지 설치 안 됨**: `lnk`, `active-win` 패키지가 설치되지 않아 모듈 로드 실패
2. **에러 처리 부족**: `addActiveApp()` 함수에서 try-catch가 제대로 동작하지 않음

## 해결 방법

### 1. 패키지 설치 (`package.json`)

```json
"dependencies": {
  "electron-store": "^8.1.0",
  "active-win": "^8.0.0"
}
```

- ❌ 제거: `app-icon`, `lnk`, `lnk-file`, `shell-link` (존재하지 않거나 불필요)
- ✅ 추가: `active-win@^8.0.0` (활성 창 정보 가져오기)

### 2. 에러 처리 개선 (`renderer.js`)

**변경 전:**
```javascript
async function addActiveApp() {
  const btn = document.getElementById('btn-add-active');
  const originalText = btn.textContent;
  
  // 카운트다운
  for (let i = 3; i > 0; i--) {
    btn.textContent = `${i}`;
    btn.disabled = true;
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  
  btn.textContent = '...';
  
  // 활성 창 정보 가져오기
  const result = await ipcRenderer.invoke('get-active-window');
  
  btn.textContent = originalText;
  btn.disabled = false;
  // ... (에러 처리)
}
```

**변경 후:**
```javascript
async function addActiveApp() {
  const btn = document.getElementById('btn-add-active');
  const originalText = btn.textContent;
  
  try {
    btn.disabled = true;
    
    // 카운트다운
    for (let i = 3; i > 0; i--) {
      btn.textContent = `${i}`;
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    btn.textContent = '...';
    
    // 활성 창 정보 가져오기
    const result = await ipcRenderer.invoke('get-active-window');
    
    if (result.error) {
      alert(`활성 창 정보를 가져올 수 없습니다:\n${result.error}\n\n다른 프로그램을 활성화하고 다시 시도하세요.`);
      return;
    }
    // ... (나머지 처리)
    
  } catch (error) {
    console.error('현재 앱 등록 실패:', error);
    alert(`오류 발생: ${error.message}`);
  } finally {
    btn.textContent = originalText;
    btn.disabled = false;
  }
}
```

**주요 개선 사항:**
- `try-catch-finally` 블록으로 감싸기
- **finally 블록**에서 버튼 상태 복원 → 에러 발생 시에도 버튼이 정상화됨
- 에러 발생 시 사용자에게 명확한 메시지 표시

### 3. .lnk 파일 지원 제거 (임시)

바로가기 파일(.lnk) 지원은 적절한 패키지를 찾을 때까지 제거했습니다.
- 현재는 `.exe` 파일만 드래그&드롭 지원
- 향후 Node.js 네이티브 API나 다른 방법으로 구현 예정

## 테스트 방법

1. **런처 시작**
   ```bash
   npm start
   ```

2. **⭐ 버튼 테스트**
   - `Alt+~`로 런처 열기
   - 다른 앱 (Cursor, Claude, Chrome 등) 활성화
   - 런처로 돌아와서 ⭐ 버튼 클릭
   - 3초 카운트다운 후 앱이 런처에 추가되는지 확인

3. **에러 케이스 테스트**
   - 런처만 열려 있을 때 ⭐ 버튼 클릭
   - 에러 메시지가 표시되고 버튼이 정상 복구되는지 확인

## 다음 단계

- [ ] .lnk 파일 지원 (Windows Shell API 사용)
- [ ] 더 나은 에러 메시지
- [ ] 로딩 상태 UI 개선

