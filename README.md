# 공고 목록 웹서비스

입찰공고를 빠르게 검색하고 조회할 수 있는 웹서비스입니다.

## 🚀 주요 기능

### 검색 기능
- **공고명 검색**: 공고명으로 키워드 검색
- **개찰일자 검색**: 시작일과 종료일 범위로 검색
- **수요기관 검색**: 수요기관명으로 검색

### 자동 필터링 (백엔드)
- 검색유형: 입찰공고
- 업무구분: 일반용역, 물품
- 공고종류: 실공고
- 개찰일자: 오늘 ~ 2개월 후
- 추정가격: 40억 이상

### 데이터 표시
- **테이블 형태**: 구분, 공고명, 추정가격, 수요기관, 게시일자, 단계, 세부절차, 세부절차상태
- **페이지네이션**: 20개씩 페이지 처리
- **엑셀 다운로드**: 현재 검색 결과를 .xlsx 파일로 다운로드

## 🛠️ 기술 스택

- **Frontend**: Next.js 14 (App Router), TypeScript
- **Styling**: Tailwind CSS, ShadCN UI
- **Excel 처리**: SheetJS (xlsx)
- **날짜 처리**: date-fns
- **아이콘**: Lucide React

## 📁 프로젝트 구조

```
├── app/
│   ├── layout.tsx          # 루트 레이아웃
│   ├── page.tsx            # 메인 페이지
│   └── globals.css         # 전역 스타일
├── components/
│   ├── BidListPage.tsx     # 메인 페이지 컴포넌트
│   ├── SearchHeader.tsx    # 검색 헤더
│   ├── BidListingsTable.tsx # 입찰 목록 테이블
│   └── ExcelExport.tsx     # 엑셀 다운로드
├── hooks/
│   └── useBids.ts          # 입찰 데이터 훅
├── types/
│   └── bid.ts              # 타입 정의
└── components/ui/           # ShadCN UI 컴포넌트들
```

## 🚀 시작하기

### 1. 의존성 설치
```bash
npm install
# 또는
pnpm install
```

### 2. 개발 서버 실행
```bash
npm run dev
# 또는
pnpm dev
```

### 3. 브라우저에서 확인
```
http://localhost:3000
```

## 📋 사용법

### 검색하기
1. **공고명** 입력창에 검색하고 싶은 키워드를 입력
2. **개찰일자** 시작일과 종료일을 선택 (선택사항)
3. **수요기관** 입력창에 기관명을 입력 (선택사항)
4. **검색** 버튼을 클릭하여 결과 확인

### 페이지 이동
- **처음**: 첫 페이지로 이동
- **이전**: 이전 페이지로 이동
- **페이지 번호**: 특정 페이지로 직접 이동
- **다음**: 다음 페이지로 이동
- **끝**: 마지막 페이지로 이동

### 엑셀 다운로드
- 검색 결과가 있을 때 **엑셀 다운로드** 버튼이 표시됩니다
- 클릭하면 현재 검색 결과를 Excel 파일(.xlsx)로 다운로드합니다

## 🔧 개발 정보

### 목업 데이터
현재는 목업 데이터를 사용하여 기능을 테스트할 수 있습니다. 실제 운영 시에는 다음을 구현해야 합니다:

1. **API 연동**: 나라장터 API 또는 자체 데이터베이스 연동
2. **실시간 데이터**: 실시간 공고 정보 업데이트
3. **사용자 인증**: 로그인/회원가입 기능
4. **즐겨찾기**: 관심 공고 저장 기능

### 환경 설정
- Node.js 18+ 필요
- Next.js 14 사용
- TypeScript 지원

## 📝 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 문의

프로젝트에 대한 문의사항이 있으시면 이슈를 생성해 주세요.
