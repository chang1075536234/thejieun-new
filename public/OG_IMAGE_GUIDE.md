# 오픈 그래프 이미지 가이드

## 필요한 이미지

### og-image.jpg
- **위치**: `/public/og-image.jpg`
- **크기**: 1200 x 630 픽셀 (권장)
- **형식**: JPEG, PNG, WebP
- **용량**: 8MB 이하 (권장: 300KB 이하)
- **용도**: 카카오톡, 페이스북, 트위터 등 SNS 공유 시 표시되는 이미지

## 이미지 제작 가이드

### 포함할 내용
1. **로고**: 더지은복지회 로고
2. **텍스트**: "더지은복지회" 또는 주요 슬로건
3. **배경**: 브랜드 컬러 또는 복지 관련 이미지
4. **여백**: 가장자리에서 최소 40px 이상 여백 확보

### 디자인 팁
- 텍스트는 명확하고 읽기 쉽게
- 모바일에서도 잘 보이도록 큰 글씨 사용
- 브랜드 아이덴티티에 맞는 색상 사용
- 이미지 중앙에 주요 내용 배치

## 온라인 도구

### 무료 OG 이미지 제작 도구
1. **Canva** (https://www.canva.com)
   - 템플릿: "Open Graph" 또는 "Facebook Post" 검색
   - 크기: 1200 x 630 픽셀로 커스텀

2. **Figma** (https://www.figma.com)
   - 프레임 크기: 1200 x 630 픽셀

3. **Adobe Express** (https://www.adobe.com/express)

## Favicon도 추가하세요!

### favicon.ico
- **위치**: `/public/favicon.ico` 또는 `/app/favicon.ico`
- **크기**: 32x32 픽셀 (또는 16x16, 48x48 멀티 사이즈)
- **형식**: ICO, PNG
- **용도**: 브라우저 탭에 표시되는 아이콘

### 생성 도구
- https://favicon.io
- https://realfavicongenerator.net

## 이미지 추가 후

이미지를 추가한 후 다음을 확인하세요:

1. **파일 경로 확인**
   ```
   /public/og-image.jpg  ✓
   /public/favicon.ico   ✓ (선택사항)
   ```

2. **OG 이미지 테스트**
   - https://www.opengraph.xyz/
   - https://developers.facebook.com/tools/debug/
   - 카카오톡 개발자 도구

3. **캐시 제거**
   - SNS에서 이미지가 업데이트 안 될 경우 캐시 제거 필요

