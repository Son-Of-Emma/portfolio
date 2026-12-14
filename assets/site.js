/* IXE // shared page script
   Builds the header, footer, project lists, resume and project pages
   from assets/data.js.
   Each page names itself with  data-page="home|projects|resume|project|pending"
   and the active nav item with data-nav="home|projects|resume".
   A project page also names its project with data-slug="...". */
(() => {
  "use strict";

  const S = window.SITE;
  const PROJECTS = window.PROJECTS || [];
  const root = document.querySelector("[data-page]");
  if (!S || !root) return;

  const page = root.dataset.page;
  const current = root.dataset.nav || page;
  const $ = (id) => document.getElementById(id);
  const pad = (n) => String(n).padStart(2, "0");
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const urlOf = (p) => p.slug + ".html";
  const mount = (id, html) => { const el = $(id); if (el) el.innerHTML = html; };

  /* ----- shared header and footer ----- */
  const headerHTML = () => `
    <a class="logo" href="index.html" aria-label="${esc(S.name)}, home">${esc(S.logo)}</a>
    <p class="tagline">${S.tagline.map(esc).join("<br>")}</p>
    <nav class="nav" aria-label="Primary"><ul>${S.nav.map((n) => `
      <li><a href="${esc(n.href)}"${n.key === current ? ' aria-current="page"' : ""}><span class="br" aria-hidden="true">[&nbsp;</span>${esc(n.num)} ${esc(n.label)}<span class="br" aria-hidden="true">&nbsp;]</span></a></li>`).join("")}
    </ul></nav>`;

  const footerHTML = () => `
    <div>
      <p class="label">${esc(S.footer.end)}</p>
      <p class="contact">Contact me: <a id="contact-email" href="mailto:${esc(S.email)}">${esc(S.email)}</a><button class="copy" type="button" data-copy="${esc(S.email)}" aria-label="Copy email address">[ copy ]</button></p>
      <span class="sr" id="live" role="status"></span>
    </div>
    <div class="foot-fine">
      <p class="label">${S.footer.lines.map(esc).join("<br>")}</p>
      <p class="label">&copy; ${esc(S.footer.year)}</p>
    </div>`;

  /* ----- home page cards and projects page rows ----- */
  const cardHTML = (p, i) => `
    <li><a class="card" href="${esc(urlOf(p))}">
      <span class="label">${pad(i + 1)} // ${esc(p.cardKind)}</span>
      <h3 class="card-title">${esc(p.title)}</h3>
      <span class="card-tags label">${p.skills.map(esc).join(" // ")}</span>
      <div class="card-foot"><span class="open">Open project</span><span class="arrow" aria-hidden="true">-&gt;</span></div>
    </a></li>`;

  const rowHTML = (p, i) => `
    <li><a class="row" href="${esc(urlOf(p))}">
      <div class="row-tile"><span class="row-letter" aria-hidden="true">${esc(p.letter || String.fromCharCode(65 + i))}</span><span class="label">Recording ${pad(i + 1)}</span></div>
      <div class="row-body">
        <span class="label">${esc(p.kind)}</span>
        <h2 class="row-title">${esc(p.title)}</h2>
        <span class="row-skills">${p.skills.map(esc).join(" &middot; ")}</span>
        <div class="row-cta"><span class="row-open">View project dossier <span class="arrow" aria-hidden="true">-&gt;</span></span><span class="row-num" aria-hidden="true">${pad(i + 1)}</span></div>
      </div>
    </a></li>`;

  /* ----- placeholder for pages that are not built yet ----- */
  const pendingHTML = () => `
    <div class="kicker label"><span>Signal pending</span></div>
    <section class="stub">
      <p class="label">${esc(root.dataset.kind || "Page")} // not yet recorded</p>
      <h1 class="stub-title">${esc(root.dataset.title || "Coming soon")}</h1>
      <p class="stub-text">This page is queued for the next build of the site. Everything else is ready to explore.</p>
      <a class="textlink" href="${esc(root.dataset.back || "index.html")}">&lt;- ${esc(root.dataset.backLabel || "Back to home")}</a>
    </section>`;

  /* ----- resume page ----- */
  const R = window.RESUME;
  const downArrow = '<svg class="dl-arrow" viewBox="0 0 12 16" width="12" height="16" aria-hidden="true" focusable="false"><path d="M6 1v13M1.5 9.5 6 14l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"/></svg>';
  const spans = (a) => a.map((t) => `<span>${esc(t)}</span>`).join("");

  const entryHTML = (e) => `
    <article class="entry">
      ${e.head ? `<h3 class="entry-head">${spans(e.head)}</h3>` : ""}
      ${e.meta ? `<p class="entry-meta">${esc(e.meta)}</p>` : ""}
      ${e.lines ? `<p class="entry-lines">${spans(e.lines)}</p>` : ""}
      ${e.bullets ? `<ul class="points">${e.bullets.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
      ${e.text ? `<p class="entry-text">${esc(e.text)}</p>` : ""}
    </article>`;

  const sectionHTML = (s, i) => `
    <section class="res-sec" aria-labelledby="res-${i + 1}">
      <h2 id="res-${i + 1}">${pad(i + 1)} / ${esc(s.title)}</h2>
      ${s.entries.map(entryHTML).join("")}
    </section>`;

  const resumeHTML = () => {
    const side = R.side;
    const dl = side.pdf
      ? `<a class="btn btn-block" href="${esc(side.pdf)}" target="_blank" rel="noopener">Download PDF ${downArrow}</a>`
      : `<button class="btn btn-block" type="button" id="pdf-btn" aria-describedby="pdf-note">Download PDF ${downArrow}</button>`;
    return `
      <div class="kicker label"><span>${esc(R.kicker)}</span></div>
      <h1 class="page-title">${esc(R.title)}</h1>
      <div class="resume">
        <aside class="res-side" aria-label="Contact details">
          <p class="side-name">${esc(side.name)}</p>
          <div class="side-info">
            <p>${esc(side.place)}</p>
            <p><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></p>
            <p>${esc(side.phone)}</p>
          </div>
          <div class="side-dl">${dl}<p class="side-note" id="pdf-note">${esc(side.pdfNote)}</p></div>
          <p class="side-tags label">${side.tags.map(esc).join("<br>")}</p>
        </aside>
        <div class="res-main">${R.sections.map(sectionHTML).join("")}</div>
      </div>`;
  };

  /* ----- project dossier page ----- */
  const paras = (v) => [].concat(v || []).map((t) => `<p>${esc(t)}</p>`).join("");

  const projectHTML = () => {
    const i = PROJECTS.findIndex((p) => p.slug === root.dataset.slug);
    if (i < 0) return pendingHTML();
    const p = PROJECTS[i];
    const side = p.letter || String.fromCharCode(65 + i);
    const learned = Array.isArray(p.learned)
      ? `<ul class="points">${p.learned.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`
      : paras(p.learned);
    const visuals = (p.visuals || []).length
      ? `<div class="visual-grid">${p.visuals.map((v) => `<figure><img src="${esc(v.src)}" alt="${esc(v.alt || "")}" loading="lazy">${v.caption ? `<figcaption class="label">${esc(v.caption)}</figcaption>` : ""}</figure>`).join("")}</div>`
      : `<div class="visual-empty"><div class="viewfinder"><span class="vb" aria-hidden="true">[</span><span class="label">Visual to be added</span><span class="vb" aria-hidden="true">]</span></div></div>`;
    const fact = (n, title, body) => `
      <article class="fact"><span class="fact-num">${n}</span><h2>${title}</h2><div class="fact-body">${body}</div></article>`;
    return `
      <div class="kicker label"><a class="back" href="projects.html">&lt;- All projects</a><span>Recording ${pad(i + 1)} / Side ${esc(side)}</span></div>
      <h1 class="page-title dossier-title">${(p.titleLines || [p.title]).map((t) => `<span>${esc(t)}</span>`).join("")}</h1>
      <section class="strip skills-bar" aria-label="Demonstrated skills">
        <p class="strip-label"><span>Demonstrated skills</span></p>
        <p class="skills-list">${p.skills.map((s, k) => `<span class="sk">${esc(s)}${k < p.skills.length - 1 ? " /" : ""}</span>`).join(" ")}</p>
      </section>
      <div class="trio">
        ${fact("01", "The problem", paras(p.problem))}
        ${fact("02", "What I did", paras(p.did))}
        ${fact("03", "What I learned", learned)}
      </div>
      <section class="visual" aria-labelledby="visual-h">
        <h2 class="label" id="visual-h">04 / Visual</h2>
        ${visuals}
      </section>`;
  };

  mount("site-header", headerHTML());
  mount("site-footer", footerHTML());

  if (page === "home") {
    mount("home-cards", PROJECTS.slice(0, S.featured || 4).map(cardHTML).join(""));
    const count = $("home-count");
    if (count) count.textContent = `${pad(PROJECTS.length)} projects // click to explore`;
  }
  if (page === "projects") mount("project-rows", PROJECTS.map(rowHTML).join(""));
  if (page === "resume" && R) mount("main", resumeHTML());
  if (page === "project") mount("main", projectHTML());
  if (page === "pending") mount("main", pendingHTML());

  /* ----- "Download PDF" before a PDF address is set: point at the note ----- */
  const pdfBtn = $("pdf-btn");
  if (pdfBtn) pdfBtn.addEventListener("click", () => {
    const note = $("pdf-note");
    if (!note) return;
    note.classList.add("is-flash");
    const live = $("live"); if (live) live.textContent = note.textContent;
    clearTimeout(pdfBtn._t);
    pdfBtn._t = setTimeout(() => note.classList.remove("is-flash"), 1800);
  });

  /* ----- copy-to-clipboard for the contact email ----- */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const say = (msg) => {
      btn.textContent = msg;
      const live = $("live"); if (live) live.textContent = msg;
      clearTimeout(btn._t);
      btn._t = setTimeout(() => { btn.textContent = "[ copy ]"; }, 1800);
    };
    const selectText = () => {
      const el = $("contact-email");
      if (!el) return;
      const range = document.createRange();
      range.selectNodeContents(el);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      say("[ press ctrl+c ]");
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(btn.dataset.copy).then(() => say("[ copied ]"), selectText);
    } else {
      selectText();
    }
  });
})();
