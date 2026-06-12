# 했나?

이미 수행한 행동을 빠르게 기록하고, 마지막으로 언제 했는지 확인하는 생활기록 앱입니다.

## 기술 스택

- Next.js App Router
- TypeScript
- Tailwind CSS
- Firebase Realtime Database
- GitHub
- Vercel

## 프로젝트 구조

```text
app/
  actions/
    page.tsx
  records/
    page.tsx
  globals.css
  layout.tsx
  page.tsx
components/
  AppShell.tsx
  BottomNav.tsx
  RecordList.tsx
  Section.tsx
  Status.tsx
hooks/
  useHaetnaData.ts
lib/
  date.ts
  firebase.ts
  firebaseApi.ts
  records.ts
types/
  index.ts
.env.example
README.md
```

## Firebase 설정 방법

1. Firebase Console에서 새 프로젝트를 만듭니다.
2. Realtime Database를 생성합니다.
3. 웹 앱을 추가한 뒤 Firebase 설정값을 확인합니다.
4. `.env.example`을 복사해 `.env.local` 파일을 만들고 값을 입력합니다.

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_DATABASE_URL=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

Realtime Database의 데이터는 다음 구조로 저장됩니다.

```json
{
  "haetna": {
    "actions": {
      "actionId": {
        "title": "분리수거",
        "favorite": true
      }
    },
    "records": {
      "recordId": {
        "action": "분리수거",
        "createdAt": 1749714180
      }
    }
  }
}
```

날짜와 시간은 `createdAt` timestamp에서 화면 표시 시 계산합니다. 불필요한 중복 저장을 줄이기 위한 방식입니다.

개발 중 테스트 규칙 예시는 다음과 같습니다.

```json
{
  "rules": {
    "haetna": {
      ".read": true,
      ".write": true
    }
  }
}
```

공개 앱으로 배포하기 전에는 운영 환경에 맞는 보안 규칙을 적용하세요. 이 프로젝트는 로그인 기능을 구현하지 않습니다.

## 로컬 실행

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`을 엽니다.

## GitHub 업로드 방법

```bash
git init
git add .
git commit -m "Initial haetna app"
git branch -M main
git remote add origin https://github.com/사용자명/저장소명.git
git push -u origin main
```

## Vercel 배포 방법

1. GitHub에 프로젝트를 업로드합니다.
2. Vercel에서 `New Project`를 선택합니다.
3. GitHub 저장소를 연결합니다.
4. Environment Variables에 `.env.local`과 같은 Firebase 값을 등록합니다.
5. Deploy를 누릅니다.

## Firebase 호출 최소화 설계

- 실시간 리스너 `onValue`를 사용하지 않고 초기 진입 시 `get()`으로만 읽습니다.
- 행동과 기록은 각각 한 번씩만 읽고, 저장/수정/삭제 후 로컬 상태를 갱신합니다.
- 기록에는 행동명과 timestamp만 저장하고 날짜/시간 문자열은 중복 저장하지 않습니다.
- 즐겨찾기 마지막 기록 시간, 오늘 목록, 최근 목록은 이미 읽은 records에서 계산합니다.
