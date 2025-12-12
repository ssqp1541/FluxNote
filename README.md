# FluxNote - 반응형 메모 앱

Create React App을 사용하여 구축된 반응형 메모 앱입니다.

## 주요 기능

- ✅ 새로운 노트 작성
- ✅ 기존 노트 수정
- ✅ 노트 저장 및 삭제
- ✅ 제목 또는 내용으로 노트 검색
- ✅ 반응형 디자인 (모바일, 태블릿, 데스크톱 지원)
- ✅ 로컬 스토리지를 통한 데이터 영속성

## 설치 및 실행

### 사전 요구사항

- Node.js (v14 이상)
- npm 또는 yarn

### 설치

```bash
npm install
```

### 실행

```bash
npm start
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 앱을 확인할 수 있습니다.

### 빌드

```bash
npm run build
```

프로덕션 빌드를 생성합니다.

## 프로젝트 구조

```
note-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── NoteList.js
│   │   ├── NoteList.css
│   │   ├── NoteItem.js
│   │   ├── NoteItem.css
│   │   ├── NoteForm.js
│   │   ├── NoteForm.css
│   │   ├── SearchBar.js
│   │   └── SearchBar.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 사용 방법

1. **새 노트 작성**: "새 노트" 버튼을 클릭하여 새 노트를 작성합니다.
2. **노트 수정**: 왼쪽 사이드바에서 노트를 선택한 후 내용을 수정합니다.
3. **노트 삭제**: 노트 목록에서 각 노트의 × 버튼을 클릭하여 삭제합니다.
4. **노트 검색**: 상단 검색창에 키워드를 입력하여 제목 또는 내용으로 노트를 검색합니다.

## 기술 스택

- React 18.2.0
- Create React App
- CSS3 (반응형 디자인)
- LocalStorage (데이터 저장)

## 라이선스

MIT

