# 🚀 myLauncher - 빠른 시작 가이드

## ✅ 현재 상태
- ✅ `npm start` 실행 완료
- ✅ 애플리케이션 실행 중

---

## 📋 지금 바로 해볼 것!

### 1️⃣ 런처 열기 (10초)
```
키보드에서 Ctrl+Space 누르기
→ 화면 중앙에 런처가 나타납니다!
```

### 2️⃣ 예제 앱 자동 등록 (30초)
**새 터미널 열고:**
```bash
cd myLauncher
node setup-examples.js
```

그 다음 현재 실행 중인 앱을 종료하고 다시 시작:
```bash
npm start
```

이제 `Ctrl+Space`를 누르면 5개의 예제 앱이 보입니다!
- 🌐 Google
- 📝 메모장
- 🔢 계산기
- 💻 GitHub
- 🎬 YouTube

### 3️⃣ 앱 클릭해서 실행 (5초)
```
메모장 아이콘 클릭 → 메모장이 열립니다!
Google 아이콘 클릭 → 브라우저가 열립니다!
```

---

## 🎮 기능 테스트

### ➕ 앱 추가하기
1. `Ctrl+Space`로 런처 열기
2. 왼쪽 상단 `+` 버튼 클릭
3. 정보 입력:
   - 이름: `카카오톡`
   - 경로: `C:\Program Files (x86)\Kakao\KakaoTalk\KakaoTalk.exe`
   - 아이콘: 💬 선택
4. 저장 클릭

### 🌐 웹사이트 추가하기
1. `+` 버튼 클릭
2. 정보 입력:
   - 이름: `네이버`
   - 경로: `https://www.naver.com`
   - 아이콘: 🌐 선택
3. 저장 클릭

### ➕➖ 크기 조정
- `+` 버튼: 아이콘 크게
- `−` 버튼: 아이콘 작게

### ✏️ 수정하기
- 아이콘 우클릭 → 정보 수정

### 🗑️ 삭제하기
- 아이콘에 마우스 올리기 → X 버튼 클릭

### ✕ 닫기
- `ESC` 키
- 다른 곳 클릭
- 오른쪽 상단 X 버튼

---

## 📱 추천 앱 등록

### Windows 기본 앱
```
메모장: notepad
계산기: calc:
그림판: mspaint
작업 관리자: taskmgr
탐색기: explorer
설정: ms-settings:
```

### 자주 쓰는 폴더
```
이름: 다운로드
경로: C:\Users\[사용자명]\Downloads
아이콘: 📁

이름: 문서
경로: C:\Users\[사용자명]\Documents
아이콘: 📄
```

### 자주 가는 웹사이트
```
Google: https://www.google.com (🌐)
YouTube: https://www.youtube.com (🎬)
GitHub: https://github.com (💻)
Gmail: https://mail.google.com (📧)
ChatGPT: https://chat.openai.com (🤖)
```

---

## 🎯 완성 체크리스트

테스트해보세요:

- [ ] `Ctrl+Space`로 런처 열기/닫기
- [ ] 예제 앱 5개 자동 등록
- [ ] 메모장 아이콘 클릭해서 실행
- [ ] Google 아이콘 클릭해서 브라우저 열기
- [ ] 새 앱 추가하기
- [ ] 크기 조정 (+/− 버튼)
- [ ] 앱 우클릭으로 수정
- [ ] 앱에 마우스 올려서 X 버튼으로 삭제
- [ ] 10개 이상 앱 추가해서 스크롤 테스트

---

## 🔧 추가 설정 (선택사항)

### 시작 프로그램 등록
Windows 시작 시 자동 실행:
```bash
# register-startup.bat 실행
```

### 단축키 변경
`SHORTCUTS.md` 파일 참고
- 기본: `Ctrl+Space`
- 추천: `Ctrl+Alt+L`

### 실행 파일(.exe) 만들기
```bash
npm run build
```
`dist` 폴더에 설치 파일 생성

---

## 📚 상세 문서

- **USAGE_GUIDE.md** - 전체 사용 가이드
- **SHORTCUTS.md** - 단축키 커스터마이징
- **BUILD.md** - 빌드 및 배포
- **README.md** - 프로젝트 정보

---

## ❓ 문제 발생 시

### 런처가 안 나타나요
- 터미널에 오류 메시지가 있는지 확인
- 다른 화면에 있는지 확인 (멀티 모니터)

### 단축키가 안 먹혀요
- 다른 프로그램이 `Ctrl+Space` 사용 중
- `SHORTCUTS.md` 참고해서 단축키 변경

### 앱이 실행 안 돼요
- 경로가 정확한지 확인
- "찾아보기" 버튼으로 파일 직접 선택

---

## 🎉 완성!

모든 체크리스트를 완료하셨나요?
축하합니다! myLauncher를 마스터하셨습니다! 🚀

이제 당신만의 커스텀 런처를 즐기세요!

