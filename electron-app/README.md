# SR-MEMO Desktop App (Electron)

SR-MEMO 웹 서비스(`https://memo.silverruler.xyz:2096`)를 Windows 데스크톱 앱으로 감싼 Electron 래퍼 프로젝트입니다.  
`electron-window-state`를 사용해 마지막으로 사용한 창 위치와 크기를 자동으로 기억합니다.

## 사전 요구 사항

- [Node.js](https://nodejs.org/) (v18 이상 권장)
- npm (Node.js에 포함)
- Windows용 실행 파일(`.exe` / `.zip`) 빌드를 위해서는 Windows 환경 또는 Wine/NSIS 지원 환경이 필요합니다.

## 설치

```bash
cd electron-app
npm install
```

## 로컬 실행 (개발/테스트)

`package.json`의 `scripts`에 `start`가 따로 없으므로 `npx electron .`로 실행할 수 있습니다.

```bash
npx electron .
```

## Windows 앱 빌드 방법

`package.json`에 설정된 기본 빌드 스크립트는 Windows x64 포터블 압축(`.zip`) 버전을 생성합니다.

```bash
npm run build
```

위 명령은 내부적으로 다음을 실행합니다:

```bash
electron-builder --win zip --x64
```

빌드가 완료되면 `dist/` 폴더에 결과물이 생성됩니다:
- `dist/SR-MEMO-1.0.0-win.zip` (압축 해제 후 `SR-MEMO.exe` 바로 실행 가능)
- `dist/win-unpacked/` (압축 해제된 실행 파일 디렉토리)

### 설치형(NSIS `.exe`) 빌드가 필요한 경우

```bash
npx electron-builder --win nsis --x64
```

### macOS 빌드가 필요한 경우

macOS 환경에서 아래 명령을 실행합니다:

```bash
npx electron-builder --mac
```

## 주요 파일 구성

- `main.js`: Electron 메인 프로세스 (창 생성, 창 상태 저장, 원격 URL 로드)
- `package.json`: 앱 메타데이터(`appId`, `productName`) 및 `electron-builder` 빌드 설정
- `icon.png`: 앱 아이콘
