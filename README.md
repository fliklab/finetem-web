# 파인템 기업 사이트

## 로컬 미리보기

```sh
node build.mjs
python3 -m http.server 8770 --bind 127.0.0.1 --directory dist
```

브라우저에서 [http://127.0.0.1:8770/](http://127.0.0.1:8770/)을 엽니다. 페이지 콘텐츠는 `src/pages.mjs`, 공통 헤더와 푸터는 `build.mjs`, 사진·서체·스타일은 `public/assets/`에서 수정합니다. 수정한 뒤에는 다시 빌드합니다.

## GitHub Pages 배포

`main`에 푸시하면 GitHub Actions가 사이트를 빌드하고 Pages에 배포합니다. 문의는 Google Forms로 접수하며, 설명회 신청은 Pages에서 접수 준비 중으로 표시합니다.

## Google Forms 문의 접수

`/contact/`의 이름, 이메일, 문의 내용은 기존 페이지에서 입력합니다. 제출하면 Google Forms의 확인 화면이 열리고, 운영자는 [Google Forms 편집 화면](https://docs.google.com/forms/d/1dl6f70MEhXX0NUMKqMAEIxvzOinT_L3JlnX6z8O8eZQ/edit)의 응답 탭에서 내용을 확인합니다. 사이트의 이메일 입력란은 Google Forms의 기본 이메일 수집 항목(`emailAddress`)에 연결합니다. 양식 설정에서 이메일 수집을 ‘응답자 입력’, 응답 사본 전송을 ‘항상’으로 설정합니다. 양식을 교체하거나 질문을 다시 만들면 `src/pages.mjs`의 `inquiryForm`에 지정한 주소와 질문 ID를 확인합니다. 로컬 미리보기에서는 입력 검증만 동작합니다.

## Netlify 연결

빌드 명령은 `node build.mjs`이고 게시 디렉터리는 `dist`입니다. 저장소를 Netlify 사이트에 연결하고 Forms에서 폼 감지를 켠 뒤 배포합니다.

| 페이지 | Netlify 폼 이름 | 완료 화면 |
| --- | --- | --- |
| 설명회 신청 `/briefing/` | `briefing-registration` | `/briefing/complete/` |

Netlify 배포 사이트에서 설명회 신청을 테스트하고 Netlify Forms의 접수 내역과 완료 화면을 확인합니다. 운영 담당자가 대시보드에서 신청을 확인하거나 Forms의 Submission notifications에 담당자 이메일을 추가할 수 있습니다. 참가자 안내는 운영자가 작성해 보냅니다.

## 공개 전 확인 항목

| 영역 | 현재 화면 | 확인할 내용 |
| --- | --- | --- |
| 브랜드 자산 | 글자로 표시한 파인템 로고, 임시 F 파비콘, AI 이미지 2장 | 공식 로고·파비콘과 대체 사진 또는 임시 자산 사용 승인 |
| 회사 소개 | 확인된 플랫폼 설명 | 공식 법인명, 회사 및 팀 소개, 공개 연락처 |
| 서비스 | 제품 기획 등록 및 진행 중인 펀딩 목록 링크 준비 중 | 실제 URL과 제공 시점, 등록 조건, 심사 여부, 비용 |
| 프로젝트·사례 | 인터뷰와 프로젝트 목록 준비 중 | 공개 가능한 원고·사진과 사용 동의, 실적과 후기의 근거 |
| 문의 | 사이트 내 Google Forms 연동 입력 화면 | 접수 담당자, 개인정보 처리 안내와 보관 기준 |
| 온라인 설명회 | 온라인, 일정 추후 안내 | 개최 날짜·시간, 온라인 접속 링크, 참가자 안내 발송 담당자 |
