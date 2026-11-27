const heroImage = '<img src="/assets/makers-hero.webp" alt="작업실에서 조명 시제품을 함께 살펴보는 제작자 두 사람" width="1536" height="1024" fetchpriority="high">';
const previewOnly = process.env.SITE_PREVIEW_ONLY === "true";
const detailImage = '<img src="/assets/prototype-workbench.webp" alt="조명 시제품과 제작 스케치, 재료가 놓인 작업대" width="1200" height="800" loading="lazy">';
const imageNote = "AI로 제작한 임시 이미지";
const briefing = '<a class="button" href="/briefing/">온라인 설명회 신청</a>';
const inquiry = '<a class="button" href="/contact/">펀딩 문의하기</a>';
const inquiryForm = {
  action: "https://docs.google.com/forms/d/e/1FAIpQLSfyMvMW4haGWjQ_Gw81f1tQQU6fnqKwrg4SgXOB1PReCrJVGQ/formResponse",
  name: "entry.1047771207",
  email: "entry.1283860558",
  message: "entry.533812915",
};

const steps = `
  <ol class="steps">
    <li><span class="step-number" aria-hidden="true">01</span><h3>제품 기획 정리</h3><p>어떤 제품을 만들고 싶은지, 누가 쓰게 될지 정리해 보세요.</p></li>
    <li><span class="step-number" aria-hidden="true">02</span><h3>아이디어 등록</h3><p>만들고 싶은 제품의 기획을 플랫폼에 올립니다.</p></li>
    <li><span class="step-number" aria-hidden="true">03</span><h3>펀딩 시작</h3><p>프로젝트를 공개하고 제품에 관심 있는 구매자의 펀딩을 받습니다.</p></li>
  </ol>`;

const faq = `
  <div class="details-list">
    <details><summary>제품 기획은 어디에 올리나요?</summary><p>제품 기획은 파인템 플랫폼에 올립니다. 등록 주소는 준비 중입니다. 펀딩을 준비하면서 궁금한 점은 <a href="/contact/">문의 페이지</a>에서 남길 수 있습니다.</p></details>
    <details><summary>펀딩에 참여하려면 어디로 가나요?</summary><p>구매자는 플랫폼에서 진행 중인 프로젝트를 둘러보고 원하는 펀딩에 참여할 수 있습니다. 펀딩 목록 주소는 준비 중입니다.</p></details>
    <details><summary>온라인 설명회는 어떻게 참석하나요?</summary><p><a href="/briefing/">온라인 설명회 신청 페이지</a>에서 이메일을 남겨 주세요. 일정과 접속 방법은 추후 안내합니다.</p></details>
  </div>`;

function pageIntro(title, description) {
  return `<section class="container page-intro" aria-labelledby="page-title">
    <h1 id="page-title">${title}</h1><p class="lead">${description}</p>
  </section>`;
}

function callout(title, body, action) {
  return `<section class="callout" data-reveal><div class="container callout-inner">
    <div><h2>${title}</h2><p>${body}</p></div>${action}
  </div></section>`;
}

function editorial(title, body) {
  return `<section class="container section editorial" data-reveal>
    <div><h2>${title}</h2>${body}</div>
    <figure>${detailImage}<figcaption>${imageNote}</figcaption></figure>
  </section>`;
}

function submissionForm({ name, path, title, fieldName, label, required, button, purpose, googleForm }) {
  if (previewOnly && !googleForm) {
    return `<section class="submission" aria-labelledby="form-title">
      <h2 id="form-title">${title}</h2>
      <p>이 사이트는 미리보기입니다. 접수는 준비 중입니다.</p>
    </section>`;
  }

  const action = googleForm?.action ?? `${path}complete/`;
  const submissionAttributes = googleForm
    ? ' target="_blank" rel="noopener"'
    : ' data-netlify="true" netlify-honeypot="bot-field"';

  return `<form class="submission" name="${name}" method="POST" action="${action}"${submissionAttributes} aria-labelledby="form-title">
    ${googleForm ? "" : `<input type="hidden" name="form-name" value="${name}">`}
    <h2 id="form-title">${title}</h2>
    <p class="preview-note" role="status" hidden>로컬 미리보기에서는 입력을 확인할 수 있습니다. 실제 접수는 배포 사이트에서 가능합니다.</p>
    <div class="field"><label for="name">이름</label><input id="name" name="${googleForm?.name ?? "name"}" type="text" autocomplete="name" maxlength="100" required></div>
    <div class="field"><label for="email">이메일</label><input id="email" name="${googleForm?.email ?? "email"}" type="email" autocomplete="email" maxlength="254" required></div>
    <div class="field"><label for="message">${label}${required ? "" : ' <span class="muted">(선택)</span>'}</label><textarea id="message" name="${googleForm?.message ?? fieldName}" rows="4" maxlength="2000"${required ? " required" : ""}></textarea></div>
    <p class="form-note">${purpose}</p>
    <button class="button" type="submit">${button}</button>
    ${googleForm ? "" : '<p hidden><label>이 항목은 비워 두세요 <input name="bot-field" type="text" tabindex="-1" autocomplete="off"></label></p>'}
  </form>`;
}

function confirmation(title, message, returnPath) {
  if (previewOnly) {
    title = "접수 준비 중";
    message = "이 사이트는 미리보기입니다. 접수는 준비 중입니다.";
  }

  return {
    title,
    description: message,
    noindex: true,
    content: `<section class="container page-intro confirmation">
      <h1>${title}</h1><p class="lead">${message}</p>
      <div class="actions"><a class="button" href="/">홈으로 돌아가기</a><a class="text-link" href="${returnPath}">이전 페이지</a></div>
    </section>`,
  };
}

export const pages = {
  "/": {
    title: "만들고 싶은 제품을 펀딩으로",
    description: "누구나 제품 기획을 올리고 펀딩을 받을 수 있는 플랫폼, 파인템입니다.",
    content: `
      <section class="hero-band" aria-labelledby="home-title">
        <div class="container hero">
        <div class="hero-copy">
          <h1 id="home-title">만들고 싶은 제품, <span>펀딩으로 시작하세요</span></h1>
          <p class="lead">파인템은 누구나 제품 기획을 올리고 펀딩을 받을 수 있는 플랫폼입니다.</p>
          <div class="actions">${briefing}<a class="button button-outline" href="/contact/">펀딩 문의하기</a></div>
        </div>
        <figure class="hero-media">
          <div class="gallery" data-gallery role="region" aria-label="제작 과정 이미지">
            ${heroImage.replace("<img ", '<img class="is-current" ')}
            ${detailImage.replace("<img ", '<img aria-hidden="true" ')}
            <div class="gallery-controls" hidden>
              <button type="button" data-slide="-1" aria-label="이전 사진">‹</button>
              <span data-count aria-live="polite">1 / 2</span>
              <button type="button" data-slide="1" aria-label="다음 사진">›</button>
            </div>
          </div>
          <figcaption>${imageNote}</figcaption>
        </figure>
        </div>
      </section>
      <section class="container section home-intro" data-reveal>
        <h2>파인템은 어떤 곳인가요?</h2>
        <div>
          <p>제품을 만들고 싶은 제작자와 새로운 제품을 발견하고 싶은 구매자가 만나는 곳입니다. 제작자는 아이디어를 올려 펀딩을 시작하고, 구매자는 관심 있는 프로젝트에 참여할 수 있습니다.</p>
          <a class="text-link" href="/about/">회사 소개</a>
        </div>
        <figure>${detailImage}<figcaption>${imageNote}</figcaption></figure>
      </section>
      <section class="container section home-steps" id="journey" data-reveal>
        <div class="section-heading">
          <h2>펀딩 시작 흐름</h2>
          <a class="text-link" href="/service/">서비스 자세히 보기</a>
        </div>
        ${steps}
      </section>
      <section class="container section" id="faq" data-reveal>
        <h2>자주 묻는 질문</h2>${faq}
      </section>
    `,
  },
  "/about/": {
    title: "회사 소개",
    description: "제품을 만들고 싶은 사람과 새로운 제품을 발견하고 싶은 사람을 연결하는 파인템을 소개합니다.",
    content: pageIntro("회사 소개", "파인템은 만들고 싶은 제품이 있는 사람과 새로운 제품을 발견하고 싶은 사람을 연결합니다.")
      + editorial("제품 아이디어에 펀딩을 연결합니다", `<p>제작자는 만들고 싶은 제품의 기획을 올려 펀딩을 받을 수 있습니다. 구매자는 진행 중인 프로젝트를 둘러보고 마음에 드는 제품의 펀딩에 참여할 수 있습니다.</p>
      <a class="text-link" href="/service/">서비스 자세히 보기</a>`)
      + callout("제품 펀딩을 알아보고 있다면", "아이디어를 펀딩으로 시작하는 방법이 궁금할 때 문의해 주세요.", inquiry),
  },
  "/service/": {
    title: "서비스 소개",
    description: "파인템에서 제품 아이디어를 올리는 제작자와 펀딩에 참여하는 구매자의 이용 흐름을 확인하세요.",
    content: pageIntro("서비스 소개", "제품 아이디어를 올리고 펀딩을 시작해 보세요. 구매자는 새로운 제품을 발견하고 관심 있는 프로젝트에 참여할 수 있습니다.")
      + `<nav class="container shortcuts" aria-label="서비스 바로가기"><a href="#makers">제작자 안내</a><a href="#backers">구매자 안내</a><a href="#service-faq">이용 안내</a></nav>
      <section id="makers" class="container section" data-reveal><h2>제작자 안내</h2>${steps}
        <p class="status">제품 기획 등록 링크 준비 중</p><a class="text-link" href="/contact/">펀딩 문의하기</a>
      </section>
      <section id="backers" class="container section editorial" data-reveal>
        <div><h2>구매자 안내</h2><p>진행 중인 프로젝트에서 제작자가 어떤 제품을 만들고 싶은지 살펴보세요. 마음에 드는 제품을 발견하면 해당 프로젝트의 펀딩에 참여할 수 있습니다.</p>
        <p class="status">진행 중인 펀딩 목록 링크 준비 중</p></div>
        <figure>${detailImage}<figcaption>${imageNote}</figcaption></figure>
      </section>
      <section id="service-faq" class="container section" data-reveal><h2>이용 안내</h2>${faq}</section>`
      + callout("온라인 설명회", "제품 펀딩을 준비하는 제작자를 위한 설명회입니다.", briefing),
  },
  "/projects/": {
    title: "프로젝트·사례",
    description: "파인템의 제작자 인터뷰와 프로젝트 사례를 소개하는 공간입니다.",
    content: pageIntro("프로젝트·사례", "제품 아이디어가 시작된 배경과 펀딩을 준비하는 과정을 제작자 이야기로 소개할 예정입니다.")
      + `<section class="container section project-list" aria-label="프로젝트·사례 목록">
        <div><h2>제작자 인터뷰</h2><p>공개할 인터뷰를 준비 중입니다.</p></div>
        <div><h2>펀딩 프로젝트</h2><p>공개할 프로젝트 사례를 준비 중입니다.</p></div>
      </section>`
      + callout("내 제품 아이디어로 시작하기", "펀딩을 준비하며 궁금한 점을 남겨 주세요.", inquiry),
  },
  "/contact/": {
    title: "문의",
    description: "제품 아이디어 등록, 펀딩 준비와 파인템 이용에 대해 문의하세요.",
    content: `<section class="container section form-layout" aria-labelledby="page-title">
      <div><h1 id="page-title">문의</h1><p class="lead">제품 기획을 등록하거나 펀딩을 시작하는 과정에서 궁금한 점을 남겨 주세요.</p>
        <p>온라인 설명회에 참석하고 싶다면 <a href="/briefing/">설명회 신청 페이지</a>를 이용해 주세요.</p>
      </div>
      ${submissionForm({ name: "funding-inquiry", title: "문의 남기기", label: "문의 내용", required: true, button: "문의 보내기", purpose: "입력하신 정보는 문의 확인과 답변에 사용됩니다. 접수 결과는 새 탭에서 열립니다.", googleForm: inquiryForm })}
    </section>`,
  },
  "/briefing/": {
    title: "온라인 설명회 신청",
    description: "제품 펀딩을 준비하는 제작자를 위한 파인템 온라인 설명회에 신청하세요.",
    content: `<section class="container section form-layout" aria-labelledby="page-title">
      <div><h1 id="page-title">온라인 설명회 신청</h1><p class="lead">제품 펀딩을 준비하는 제작자를 위한 설명회입니다.</p>
        <dl class="event-details"><div><dt>일정</dt><dd>추후 안내</dd></div><div><dt>진행 방식</dt><dd>온라인</dd></div></dl>
        ${previewOnly ? "" : "<p>일정과 접속 방법은 신청하신 이메일로 안내합니다.</p>"}
      </div>
      ${submissionForm({ name: "briefing-registration", path: "/briefing/", title: "참석 신청서", fieldName: "question", label: "설명회에서 궁금한 점", required: false, button: "참석 신청하기", purpose: "입력하신 정보는 신청 확인과 설명회 안내에 사용됩니다." })}
    </section>`,
  },
  "/contact/complete/": confirmation("문의를 접수했습니다", "남겨 주신 이메일로 답변을 안내합니다.", "/contact/"),
  "/briefing/complete/": confirmation("설명회 신청을 접수했습니다", "설명회 일정과 접속 방법은 신청하신 이메일로 안내합니다.", "/briefing/"),
};
