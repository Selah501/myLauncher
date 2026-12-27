# myLauncher - 단축키 커스터마이징

## 기본 단축키

- **런처 열기/닫기**: 
  - `Alt+~` (주 단축키) - 키보드 왼쪽 상단의 틸드(~) 키
  - `Ctrl+~` (보조 단축키) - 같은 틸드(~) 키
- **런처 닫기**: `ESC`

💡 **틸드(~) 키 위치**: 
- 키보드 왼쪽 상단
- ESC 키 바로 아래
- 숫자 1 키 왼쪽
- 키 표시: **~ (틸드)** 또는 \` (백틱)
- **같은 키입니다!** 키보드마다 ~ 또는 \`로 표시될 수 있음

## 단축키 변경 방법

`main.js` 파일을 열고 다음 부분을 수정하세요:

```javascript
// 현재 설정 (app.whenReady 부분)
// 주 단축키
const ret1 = globalShortcut.register('Alt+`', toggleWindow);

// 보조 단축키  
const ret2 = globalShortcut.register('CommandOrControl+`', toggleWindow);
```

## 단축키 조합 예제

### 1. Ctrl+Alt+L
```javascript
globalShortcut.register('CommandOrControl+Alt+L', () => {
  // ...
});
```

### 2. Ctrl+Shift+Space
```javascript
globalShortcut.register('CommandOrControl+Shift+Space', () => {
  // ...
});
```

### 3. Alt+Q
```javascript
globalShortcut.register('Alt+Q', () => {
  // ...
});
```

### 4. F1
```javascript
globalShortcut.register('F1', () => {
  // ...
});
```

### 5. Ctrl+Shift+K
```javascript
globalShortcut.register('CommandOrControl+Shift+K', () => {
  // ...
});
```

## 사용 가능한 키 목록

### 수정자 키 (Modifier Keys)
- `CommandOrControl` - Windows/Linux: Ctrl, macOS: Cmd
- `Alt`
- `Shift`
- `Control` - 항상 Ctrl
- `Meta` - Windows 키 (Win)

### 일반 키
- `A-Z` - 알파벳
- `0-9` - 숫자
- `F1-F24` - 펑션 키
- `Space`, `Tab`, `Enter`, `Escape`
- `Up`, `Down`, `Left`, `Right` - 화살표
- `Home`, `End`, `PageUp`, `PageDown`
- `Insert`, `Delete`, `Backspace`
- `Plus`, `Minus` - + 와 -
- `` ` `` - 백틱

### 특수 키
- `[`, `]`, `{`, `}`, `(`, `)`
- `;`, `'`, `,`, `.`, `/`, `\`
- `=`, `-`

## 주의사항

1. **다른 프로그램과 충돌**
   - 이미 사용 중인 단축키는 작동하지 않을 수 있습니다
   - Windows 시스템 단축키 피하기 (Win+L, Ctrl+Alt+Del 등)

2. **단축키 등록 실패**
   ```javascript
   const ret = globalShortcut.register('CommandOrControl+Space', () => {
     // ...
   });
   
   if (!ret) {
     console.log('단축키 등록 실패 - 이미 사용 중입니다');
   }
   ```

3. **변경 후 재시작**
   - `main.js` 수정 후 앱을 재시작해야 적용됩니다

## 추천 단축키 조합

### 충돌 가능성 낮음
- `Ctrl+Alt+L` ⭐ 추천
- `Ctrl+Shift+Space` ⭐ 추천
- `Alt+Space+L`
- `Ctrl+~` (백틱)

### 충돌 가능성 높음 (피하기)
- `Ctrl+C`, `Ctrl+V` - 복사/붙여넣기
- `Ctrl+Z` - 실행 취소
- `Ctrl+Shift+Esc` - 작업 관리자
- `Win+D` - 바탕화면 보기
- `Alt+Tab` - 창 전환

## 여러 단축키 등록

```javascript
// 메인 단축키
globalShortcut.register('CommandOrControl+Space', toggleWindow);

// 보조 단축키
globalShortcut.register('CommandOrControl+Alt+L', toggleWindow);

function toggleWindow() {
  if (mainWindow) {
    if (mainWindow.isVisible()) {
      mainWindow.hide();
    } else {
      mainWindow.show();
      mainWindow.focus();
    }
  }
}
```

## 단축키 확인 방법

앱을 실행하고 터미널에서 출력을 확인하세요:
- "단축키 등록 실패" 메시지가 나오면 다른 조합 시도
- 메시지가 없으면 정상 등록

변경 후 꼭 저장하고 앱을 재시작하세요!

