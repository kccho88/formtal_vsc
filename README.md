# ��� Formtal Planner - Professional Digital Planner

![Formtal Planner](https://img.shields.io/badge/React-18.2.0-blue.svg)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.0-38B2AC.svg)
![License](https://img.shields.io/badge/License-MIT-green.svg)

**Formtal Planner**는 첨부된 전문 플래너 디자인을 완벽하게 재현한 디지털 플래너 앱입니다. 실제 종이 플래너의 구조와 레이아웃을 그대로 따라 만들어진 프로페셔널한 일정 관리 솔루션입니다.

## ✨ 주요 기능

### ���️ 7가지 전문 플래너 뷰

#### ��� YEARLY (연간 계획)
- 12개월 그리드 레이아웃
- 월별 목표 및 계획 수립
- 실제 플래너와 동일한 월별 카드 구조

#### ���️ VISION (비전 보드)  
- 4개 영역 비전 카드 시스템
- 가치/역할/사명/목표 분류
- 우선순위 및 기한 설정 기능

#### ��� MONTHLY (월간 플래너)
- 월간 캘린더 + Weekly Compass 조합
- 목표달성 및 성찰 섹션
- 7가지 생활 영역별 주간 계획

#### ��� DAILY (일일 플래너)
- 대형 날짜 표시 + 요일 정보
- 시간별 스케줄표 (06:00-23:00)
- 일일 목표 및 성과 체크리스트
- 영감을 주는 명언 표시

#### ��� GUIDE, ��� FUTURE, ��� NOTE
- 확장 가능한 추가 기능 영역

### ��� 스마트 데이터 관리
- **LocalStorage 자동 저장**: 실시간 입력 내용 보존
- **날짜별 데이터 관리**: 각 날짜마다 독립적인 데이터 저장
- **데이터 내보내기**: JSON 형태로 백업 가능

### ��� 프로페셔널 디자인
- **실제 플래너 레이아웃**: 첨부된 이미지와 완벽 매칭
- **고급스러운 컬러 시스템**: 레드/블루 액센트 + 그레이 베이스
- **반응형 디자인**: 데스크톱/태블릿/모바일 최적화
- **미세한 인터랙션**: 호버 효과 및 부드러운 애니메이션

## ��� 빠른 시작

### 1. 저장소 클론
```bash
git clone https://github.com/your-username/formtal-planner.git
cd formtal-planner
```

### 2. 의존성 설치
```bash
npm install
```

### 3. 개발 서버 실행
```bash
npm start
```

앱이 [http://localhost:3000](http://localhost:3000)에서 실행됩니다.

### 4. 프로덕션 빌드
```bash
npm run build
```

## ��� 플래너 사용 가이드

### ��� YEARLY VIEW
1. 12개월 그리드에서 각 월을 클릭
2. 해당 월의 주요 목표와 계획을 작성
3. 연간 비전을 월별로 세분화하여 관리

### ��� VISION VIEW  
1. 4개의 비전 카드에 핵심 영역별 목표 입력
2. 우선순위 (순서) 설정
3. 목표 달성 기한 명시
4. 장기적인 인생 비전 시각화

### ��� MONTHLY VIEW
1. **월간 캘린더**: 중요한 일정 및 이벤트 표시
2. **목표달성**: 이달의 핵심 목표 작성
3. **성찰과 개선**: 지난 달 리뷰 및 개선점
4. **Weekly Compass**: 7가지 생활 영역별 주간 계획
   - 한주의 목표, 건강, 관계, 경력, 경제, 여가, 학습

### ⏰ DAILY VIEW
1. **날짜 섹션**: 큰 날짜 표시로 오늘 집중
2. **목표달성 진보**: 오늘의 핵심 목표 설정
3. **시간별 스케줄**: 06:00부터 23:00까지 시간 관리
4. **주요성과**: 할 일 체크리스트로 성취감 확보

## ���️ 기술 스택

- **Frontend**: React 18.2.0 + Hooks
- **Styling**: TailwindCSS 3.0 + Custom CSS Variables
- **Icons**: Lucide React (1000+ 프로페셔널 아이콘)
- **Storage**: Browser LocalStorage API
- **Build**: Create React App + Webpack
- **Fonts**: Inter, Noto Sans KR (다국어 지원)

## ��� 프로젝트 구조

```
formtal-planner/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── App.js              # 메인 플래너 컴포넌트
│   ├── index.css           # 프로페셔널 플래너 스타일
│   ├── index.js            # React 앱 진입점
│   └── services/
│       └── storage.js      # LocalStorage 데이터 관리
├── build/                  # 프로덕션 빌드
├── package.json
└── README.md
```

## ��� 디자인 시스템

### 컬러 팔레트
```css
/* 기본 컬러 */
--planner-bg: #fafafa          /* 앱 배경 */
--planner-white: #ffffff       /* 카드 배경 */
--planner-gray-*: #f9fafb ~ #111827  /* 그레이스케일 */

/* 액센트 컬러 */
--planner-red: #ef4444         /* 주요 강조 */
--planner-red-light: #fef2f2   /* 부드러운 배경 */
--planner-blue: #3b82f6        /* 보조 강조 */
--planner-blue-light: #eff6ff  /* 부드러운 배경 */
```

### 타이포그래피
- **Primary**: Inter (300-700 weight)
- **Korean**: Noto Sans KR
- **Monospace**: SF Mono, Monaco, Consolas

### 그리드 시스템
- **Yearly**: 4x3 월별 그리드
- **Vision**: 2x2 비전 카드
- **Monthly**: 2:1 비율 (캘린더:컴퍼스)
- **Daily**: 2:1 비율 (스케줄:목표)

## ��� 데이터 구조

```javascript
{
  "yearlyPlans": {
    "1": "1월 목표와 계획",
    "2": "2월 목표와 계획"
    // ... 12개월
  },
  "visionData": {
    "vision1": { 
      "content": "비전 내용", 
      "order": "1", 
      "deadline": "2024.12" 
    }
    // ... 4개 비전
  },
  "monthlyData": {
    "goals": "월간 목표",
    "reflection": "성찰 내용",
    "weeklyCompass": {
      "weekGoal": "주간 목표",
      "health": "건강 계획"
      // ... 7개 영역
    }
  },
  "dailyData": {
    "goal": "일일 목표",
    "todos": [{"id": 1, "text": "할일", "completed": false}],
    "schedules": [{"id": 1, "time": "09:00", "title": "일정"}]
  }
}
```

## ��� 고급 기능

### 스마트 네비게이션
- **날짜 기반 뷰 전환**: Daily 뷰에서만 날짜 네비게이션 표시
- **키보드 단축키**: Tab을 통한 입력 필드 이동
- **자동 저장**: 1초 디바운스를 통한 효율적인 저장

### 반응형 적응
```css
/* 데스크톱 */
@media (min-width: 1200px) { 4열 그리드 }

/* 태블릿 */  
@media (max-width: 1200px) { 3열 또는 2열 그리드 }

/* 모바일 */
@media (max-width: 768px) { 1열 세로 스택 }
```

## ��� 활용 팁

### ��� 효과적인 플래닝
1. **YEARLY → MONTHLY → DAILY** 순서로 계획 수립
2. **VISION**에서 장기 목표 설정 후 세부 실행 계획 작성
3. **Weekly Compass**로 균형잡힌 생활 영역 관리
4. **데이터 내보내기**로 정기적인 백업 실시

### ��� 목표 관리
- **SMART 원칙** 적용: 구체적, 측정가능, 달성가능, 관련성, 시한성
- **우선순위 기반** 계획: 중요도와 긴급도에 따른 분류
- **정기적 리뷰**: 월말/주말 성찰 및 계획 조정

## ��� 배포 옵션

### GitHub Pages
```bash
npm run build
# build 폴더를 GitHub Pages에 배포
```

### Netlify/Vercel
- `build` 폴더를 드래그 앤 드롭으로 즉시 배포
- 자동 HTTPS 및 CDN 적용

### 도커 배포
```dockerfile
FROM nginx:alpine
COPY build/ /usr/share/nginx/html/
EXPOSE 80
```

## ��� 향후 개발 계획

### v2.0 로드맵
- [ ] **클라우드 동기화**: Firebase/Supabase 연동
- [ ] **다크 모드**: 야간 사용을 위한 다크 테마
- [ ] **인쇄 최적화**: PDF 내보내기 및 프린트 레이아웃
- [ ] **협업 기능**: 팀 플래닝 및 공유 기능
- [ ] **모바일 앱**: React Native 기반 네이티브 앱

### v1.1 예정 기능
- [ ] **습관 트래커**: 일일 습관 체크 기능
- [ ] **목표 진행률**: 시각적 프로그레스 바
- [ ] **템플릿**: 다양한 플래너 템플릿 제공
- [ ] **검색 기능**: 전체 데이터 검색 및 필터링

## ��� 기여하기

### 개발 참여
1. **Fork** the Project
2. **Create** your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** your Changes (`git commit -m 'Add some AmazingFeature'`)
4. **Push** to the Branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

### 버그 리포트 & 기능 제안
- [GitHub Issues](https://github.com/your-username/formtal-planner/issues)
- [GitHub Discussions](https://github.com/your-username/formtal-planner/discussions)

## ��� 라이선스

이 프로젝트는 **MIT 라이선스** 하에 배포됩니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

## ���‍��� 개발자 정보

**Formtal Planner** - 프로페셔널 디지털 플래너의 새로운 표준

- ��� **Email**: [contact@formtal.com](mailto:contact@formtal.com)
- ��� **Website**: [https://formtal-planner.vercel.app](https://formtal-planner.vercel.app)
- ��� **LinkedIn**: [Your LinkedIn Profile](https://linkedin.com/in/yourprofile)

---

**Formtal Planner**와 함께 더 체계적이고 효율적인 라이프 플래닝을 시작하세요! ���✨

![Demo Screenshot](https://via.placeholder.com/800x600/fafafa/374151?text=Formtal+Planner+Demo)
