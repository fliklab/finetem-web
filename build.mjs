import { cp, mkdir, writeFile } from "node:fs/promises";
import { pages } from "./src/pages.mjs";

const basePath = (process.env.SITE_BASE_PATH ?? "").replace(/\/$/, "");

const navigation = [
  ["/", "홈"],
  ["/about/", "회사 소개"],
  ["/service/", "서비스 소개"],
  ["/projects/", "프로젝트·사례"],
  ["/contact/", "문의"],
];

const escape = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");

function links(currentPath) {
  return navigation.map(([path, label]) => {
    const current = path === currentPath ? ' aria-current="page"' : "";
    return `<li><a href="${path}"${current}>${label}</a></li>`;
  }).join("\n");
}

function document(path, { title, description, content, noindex }) {
  const menu = links(path);
  const action = '<a class="button button-small" href="/briefing/">온라인 설명회 신청</a>';
  const briefing = path === "/briefing/" ? ' aria-current="page"' : "";
  return `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escape(description)}">
  ${noindex ? '<meta name="robots" content="noindex">' : ""}
  <title>${escape(title)} | 파인템</title>
  <link rel="icon" type="image/png" href="/assets/favicon-preview.png">
  <link rel="stylesheet" href="/assets/site.css">
  <script src="/assets/site.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">본문으로 건너뛰기</a>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="/" aria-label="파인템 홈">파인템</a>
      <button type="button" class="menu-toggle" aria-controls="primary-menu" aria-expanded="false" hidden><span class="menu-icon" aria-hidden="true"></span>메뉴</button>
      <div class="header-menu" id="primary-menu">
        <nav aria-label="주 메뉴"><ul>${menu}</ul></nav>
        ${action}
      </div>
    </div>
  </header>
  <main id="main">${content}</main>
  <footer class="site-footer">
    <div class="container footer-inner">
      <nav aria-label="하단 메뉴"><ul>${menu}</ul></nav>
      <div class="footer-brand"><a class="brand" href="/">파인템</a><p>누구나 제품 기획을 올리고<br>펀딩을 받을 수 있는 플랫폼</p></div>
      <div class="footer-action"><a class="button" href="/briefing/"${briefing}>온라인 설명회 신청</a></div>
      <div class="footer-bottom">© 파인템</div>
    </div>
  </footer>
</body>
</html>
`;
}

const output = new URL("./dist/", import.meta.url);
await mkdir(output, { recursive: true });
await cp(new URL("./public/assets/", import.meta.url), new URL("assets/", output), { recursive: true });

for (const [path, page] of Object.entries(pages)) {
  const folder = new URL(path.slice(1), output);
  await mkdir(folder, { recursive: true });
  const html = document(path, page).replace(/\b(href|src|action)="\/(?!\/)/g, `$1="${basePath}/`);
  await writeFile(new URL("index.html", folder), html);
}
