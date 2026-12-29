/* Generates the inner pages so the header, footer and sub-navs stay identical
   across all of them. Plain HTML has no includes, so this stands in for them:
   edit NAV or the shell below, re-run `node build-pages.mjs`, and every page
   picks the change up. It does not touch index.html.

   Content comes from Resources/chapter/CONTENT.md, which cites its sources
   (three alumni newsletters and the chapter Instagram). Anything still unknown
   is recorded in an editorial comment rather than invented.
   Templates below include the chapter-authored December 2026 updates. */
import { writeFileSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { NEWS } from "./news.mjs";
import { COMPANIES, CATEGORIES } from "./careers.mjs";

/* Cache busting. GitHub Pages serves stylesheets with a long cache life, so a
   returning visitor can get yesterday's CSS against today's HTML. Each asset
   link carries a hash of its own contents, so the URL changes exactly when the
   file does. base.css is linked directly rather than @imported, because an
   @import URL cannot be versioned from here. */
const ver = (f) => `${f}?v=${createHash("sha1").update(readFileSync(f)).digest("hex").slice(0, 8)}`;

const NAV = [
    { label: "Chapter life", href: "brotherhood.html" },
    { label: "Experiences",  href: "traditions.html" },
    { label: "Careers",     href: "career.html" },
    { label: "News",        href: "news.html" },
];
const CTA = { label: "Meet us", href: "rush.html" };

const SUBNAV = {
    values: [
        { label: "Our values",   href: "values.html" },
        { label: "Brotherhood", href: "brotherhood.html" },
        { label: "Service",     href: "service.html" },
        { label: "History",     href: "history.html" },
    ],
    traditions: [
        { label: "Overview",   href: "traditions.html" },
        { label: "Buggy",      href: "buggy.html" },
        { label: "Greek Sing", href: "greek-sing.html" },
    ],
};

/* Placement data is maintained separately in careers.mjs. */
const imagePath = (name) => `images/${/\.[a-z0-9]+$/i.test(name) ? name : `${name}.webp`}`;
const INSTAGRAM = "https://www.instagram.com/sigmanucmu/";
/* Public council form link supplied by the chapter. Preserve it exactly. */
const IFC_FORM_URL = "https://app.chapterbuilder.com/forms/16519/view/?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmcmVzaCI6ZmFsc2UsImlhdCI6MTc4Mzk1NDY5OCwianRpIjoiYmI2ZjU3ZmItZjJiMi00OWIwLWJjNDEtOGYzMTg0MWQxODBkIiwidHlwZSI6ImFjY2VzcyIsInN1YiI6MTY1MTksIm5iZiI6MTc4Mzk1NDY5OCwiY2xhaW1zX3R5cGUiOiJmb3JtIn0.hYyWl16aFBJ8OizaS0a4BytJXi6PACSSl9Rxi0NAaAc";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const cur = (a, b) => (a === b ? ' aria-current="page"' : "");

const header = (file) => `        <header class="top">
            <a class="mark" href="index.html">Delta Sigma of Sigma Nu</a>
            <button type="button" class="menu-button" id="menu-button" aria-expanded="false" aria-controls="menu">Menu</button>
            <nav id="menu" aria-label="Main">
${NAV.map((n) => `                <a href="${n.href}"${cur(n.href, file)}>${n.label}</a>`).join("\n")}
                <a class="button nav-cta" href="${CTA.href}"${cur(CTA.href, file)}>${CTA.label}</a>
            </nav>
        </header>`;

const subnav = (key, file) =>
    key
        ? `\n            <nav class="subnav" aria-label="${key}">
${SUBNAV[key].map((n) => `                <a href="${n.href}"${cur(n.href, file)}>${n.label}</a>`).join("\n")}
            </nav>`
        : "";

const footer = `        <footer>
            <p class="footer-identity"><img src="images/objects/sigma-nu-wordmark-light.png" width="606" height="98" alt="Sigma Nu Fraternity" loading="lazy"><b>Delta Sigma Chapter</b><br>1085 Morewood Ave, Pittsburgh, PA</p>
            <p><a href="mailto:sigmanucmu@gmail.com">sigmanucmu@gmail.com</a><br><a href="${INSTAGRAM}">@sigmanucmu</a></p>
            <p><a href="values.html">Our values</a> &middot; <a href="leadership.html">Leadership</a><br><a href="history.html">History &amp; archive</a> &middot; <a href="donate.html">Give to the chapter</a></p>
            <p>Delta Sigma of Sigma Nu, Inc. is a 501(c)(3) nonprofit organization.</p>
        </footer>`;

const page = (o) => `<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>${esc(o.title)} &middot; Delta Sigma of Sigma Nu</title>
        <meta name="description" content="${esc(o.standfirst)}">
        <meta name="theme-color" content="#000000">
        <script>document.documentElement.classList.add("js");</script>
        <link rel="preload" href="fonts/besley.woff2" as="font" type="font/woff2" crossorigin>
        <link rel="stylesheet" href="${ver("css/base.css")}">
        <link rel="stylesheet" href="${ver("css/page.css")}">
        <link rel="stylesheet" href="${ver("css/story.css")}">
        ${o.file === "rush.html" ? `<link rel="stylesheet" href="${ver("css/rush.css")}">` : ""}
    </head>
    <body class="page-${o.file.replace(/\.html$/, "")}">
        <a class="skip-link" href="#main">Skip to content</a>
${header(o.file)}

        <main id="main">
${o.intro || `            <section class="intro" data-scene>
                <p class="kicker">${esc(o.kicker)}</p>
                <h1>${esc(o.h1)}</h1>
                <p class="standfirst">${esc(o.standfirst)}</p>
                ${o.file === "brotherhood.html" ? '<img class="chapter-prop intro-prop" src="images/props/chapter-letters.png" alt="" aria-hidden="true" width="1426" height="1103" loading="lazy">' : ""}
            </section>`}${subnav(o.sub, o.file)}

${o.body}
        </main>

${footer}
        ${o.file === "career.html" ? `<script src="${ver("js/careers.js")}" defer></script>` : ""}
        <script src="${ver("js/story.js")}" defer></script>
        <script src="${ver("js/home.js")}" onerror="document.documentElement.classList.remove('js','loading','opening','scrolls','motion-ready','menu-open');document.querySelectorAll('[inert]').forEach(function(el){el.inert=false;});"></script>
    </body>
</html>
`;

const cta = (h, p, label, href) => `            <section class="cta">
                <h2>${h}</h2>
                <div>
                    <p>${p}</p>
                    <a class="button" href="${href}">${label}</a>
                </div>
            </section>`;

const newsCard = (n) => `                        <article class="news-item" data-reveal>
                            <img src="${imagePath(n.image)}" alt="${esc(n.alt)}" width="${n.width}" height="${n.height}" loading="lazy">
                            <time datetime="${n.date}">${n.displayDate}</time>
                            <h3><a href="news.html#${n.id}">${esc(n.title)}</a></h3>
                            <p>${esc(n.summary)}</p>
                        </article>`;

const MEDIA = JSON.parse(readFileSync("images/optimized/manifest.json", "utf8"));
const responsiveImages = (html) => html.replace(/<img\b[^>]*>/g, (tag) => {
    const src = tag.match(/\bsrc="([^"]+)"/)?.[1];
    if (!src || src.includes("companies/")) return tag;
    const original = src.includes("formal26_2.jpeg") ? "images/formal26.jpeg" : src;
    const entry = MEDIA.entries.find(item => item.src === original);
    const dimensions = MEDIA.natural[src];
    if (dimensions) tag = tag.replace(/\s(?:width|height)="[^"]*"/g, "")
        .replace("<img", `<img width="${dimensions[0]}" height="${dimensions[1]}"`);
    const naturalWidth = entry?.originalWidth || dimensions?.[0];
    if (naturalWidth) {
        if (/\bstyle="/.test(tag)) tag = tag.replace(/\bstyle="([^"]*)"/, (_, style) => `style="--native-width:${naturalWidth}px;${style.replace(/--native-width:[^;"]*;?/g, "")}"`);
        else tag = tag.replace("<img", `<img style="--native-width:${naturalWidth}px;"`);
    }
    if (!entry) return tag;
    const portrait = src.includes("officers/");
    const prop = src.includes("/props/");
    const variants = entry.variants;
    const fallback = variants[Math.max(0, variants.length - 2)];
    tag = tag.replace(/\s(?:srcset|sizes)="[^"]*"/g, "")
        .replace(/\bsrc="[^"]*"/, `src="${fallback.path}"`)
        .replace(/\s(?:width|height)="[^"]*"/g, "");
    return tag.replace("<img", `<img width="${entry.originalWidth}" height="${entry.originalHeight}" srcset="${variants.map(v => `${v.path} ${v.width}w`).join(", ")}" sizes="${portrait ? "(max-width: 760px) 104px, 280px" : prop ? "(max-width: 760px) 140px, 200px" : "(max-width: 760px) calc(100vw - 40px), (max-width: 1080px) 44vw, 720px"}"`);
});

const chapterStory = (id, title, items) => `
            <section class="chapter-story" data-story aria-labelledby="${id}">
                <div class="story-heading"><h2 id="${id}">${esc(title)}</h2></div>
${items.map(item => `                <article class="story-panel" data-story-panel>
                    <figure>
                        <img class="shot" src="images/${item.image}" alt="${esc(item.alt)}" width="${item.width}" height="${item.height}" loading="lazy" decoding="async">
                        <figcaption>${esc(item.caption)}</figcaption>
                    </figure>
                    <div class="story-copy"><h3>${esc(item.title)}</h3><p>${esc(item.text)}</p></div>
                </article>`).join("\n")}
            </section>`;

const PAGES = [
    {
        file: "news.html", title: "Chapter news", kicker: "Chapter news", h1: "Chapter news",
        standfirst: "Here’s what we’ve been up to.",
        sub: null,
        body: NEWS.map(n => `            <article class="news-story" id="${n.id}">
                <div>
                    <time datetime="${n.date}">${n.displayDate}</time>
                    <h2>${esc(n.title)}</h2>
                    <p>${esc(n.summary)}</p>
                    ${n.detail ? `<p>${esc(n.detail)}</p>` : ""}
                    <p><a class="text-link" href="${n.href}">${esc(n.label)}</a></p>
                    <p class="news-source">Source: <a href="${n.source}">the chapter’s Instagram post</a>.</p>
                </div>
                <img class="shot" src="${imagePath(n.image)}" alt="${esc(n.alt)}" width="${n.width}" height="${n.height}" loading="lazy">
            </article>`).join("\n\n") +
            cta("Visit Sigma Nu", "Come meet the chapter at 1085 Morewood on the Greek Quad.", "Meet the brothers", "rush.html"),
    },
    /* ------------------------------------------------------------------ */
    {
        file: "values.html", title: "Values",
        kicker: "Values", h1: "Love, Honor, Truth",
        standfirst: "Sigma Nu began as a stand against hazing.",
        sub: "values",
        body: `            <section class="motto">
                <b>Love</b><i>&#10022;</i><b>Honor</b><i>&#10022;</i><b>Truth</b>
            </section>
            <section class="prose">
                <p class="lead">Love, Honor and Truth are the values of our fraternity.</p>
                <p>Cadets at the Virginia Military Institute founded Sigma Nu in 1869 after seeing hazing firsthand. Our chapter, Delta Sigma, was established at Carnegie Tech in 1916 and has been active ever since.</p>
                <p>Brothers and alumni refer to one another as Knights.</p>
            </section>
            <section class="figure">
                <img class="shot" src="images/initiation.webp" alt="The chapter gathered together on initiation night, spring 2024" width="900" height="675" loading="lazy">
                <p class="caption">Initiation night, spring 2024.</p>
            </section>
            ${cta("Meet the chapter", "Visit us at 1085 Morewood and ask about brotherhood, the candidate process and chapter expectations.", "Meet the brothers", "rush.html")}
            <!-- Editorial: The full creed text, the Honor Code, and the chapter's written position on hazing — the page a parent is most likely to read. -->
        `,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "brotherhood.html", title: "Brotherhood",
        kicker: "Chapter life", h1: "Our brotherhood",
        standfirst: "Come get to know us at 1085 Morewood.",
        sub: "values",
        body: `            <section class="prose">
                <p>We eat together, play games, go out and spend time talking at the house. We have fun together, and we look out for each other.</p>
                <p>Our house is on the Greek Quad at 1085 Morewood, where we hold chapter each week.</p>
            </section>

            ${chapterStory("chapter-life", "Chapter life", [{"image": "chapter-2026-greek-sing-brothers.jpg", "width": 2880, "height": 2160, "alt": "Brothers smiling together at Greek Sing, March 2026", "caption": "At Greek Sing, March 2026.", "title": "At Greek Sing", "text": "We rehearse and perform with friends from other chapters."}, {"image": "formal26.jpeg", "width": 4032, "height": 3024, "alt": "Brothers dressed for chapter formal in 2026", "caption": "Brothers at formal, 2026.", "title": "Formal and Retreat", "text": "Formals are a night out with the brothers and our guests. For Retreat, we head to rural Pennsylvania for a barbecue and games."}])}

            <!-- Editorial: Photographs of Retreat and painting the Fence. The Fence post from February 2026 is a video, so a still needs pulling from it. -->


            <section class="cta">
                <h2>Start by meeting us.</h2>
                <div><p>Come to an open rush event or arrange a visit to 1085 Morewood.</p><a class="button" href="rush.html">Meet the brothers</a></div>
            </section>`,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "service.html", title: "Service",
        kicker: "Values", h1: "Service and philanthropy",
        standfirst: "Greek Sing is our biggest philanthropy event. We placed second in philanthropy in both spring and fall 2026.",
        sub: "values",
        body: `            <section class="prose">
                <p class="lead">Philanthropy through Greek Sing.</p>
                <p>In spring 2026, we performed <i>Beauty and the Beast</i> with Tri Delta and Kappa Phi Lambda. Our show placed second in philanthropy and received Philanthropy's Choice from Cancer Bridges. The full Greek Sing event raised <b>$33,000</b> across all participants.</p>
                <p>That fall, we performed <i>Cinderella</i> with Alpha Chi Omega and placed second in philanthropy again.</p>
            </section>

            <section class="figure"><img class="shot" src="images/chapter-2026-greek-sing-performance.jpg" width="6000" height="4000" alt="The chapter performing Beauty and the Beast at Spring Greek Sing, March 2026" loading="lazy"><p class="caption">Beauty and the Beast with Tri Delta and Kappa Phi Lambda, Spring 2026.</p></section>
            ${cta("Meet the chapter", "Ask us about Greek Sing, philanthropy and chapter life at 1085 Morewood.", "Meet the brothers", "rush.html")}
            <!-- Editorial: The causes the chapter supports outside Greek Sing, any annual service events, and hours or totals if the chapter tracks them. -->
        `,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "history.html", title: "History",
        kicker: "Values", h1: "Since 1916",
        standfirst: "The oldest continually operating fraternity at Carnegie Mellon. 2026 was the chapter's 110th year.",
        sub: "values",
        body: `            <section class="prose">
                <p>James Frank Hopkins and fellow cadets founded Sigma Nu at the Virginia Military Institute in 1869, in opposition to hazing. The fraternity's values are Love, Honor and Truth.</p>
                <p>Robert Lee Edward Wildman and forty-five other men established Delta Sigma at the Carnegie Institute of Technology in 1916.</p>
                <p>We raced in the first Sweepstakes in 1920 and later competed in Booth and Greek Sing. As Greek organizations filled Beeler Street, a Sigma Nu alumnus donated his estate to the institute for the houses that became the Greek Quad.</p>
                <p>We&apos;ve moved houses several times. In fall 2024, we returned to the Greek Quad at 1085 Morewood Avenue, beside the Cut and Morewood Gardens.</p>
            </section>
            <section class="figure">
                <img class="shot" src="images/chapter-quad-return.webp" alt="Brothers, alumni and guests gathered on the patio around large gold Sigma Nu letters" width="1600" height="933" loading="lazy">
                <p class="caption">Alums back on the Greek Quad, 2024. Also featured as the cover image for the Spring 2026 Alumni Newsletter,&nbsp;<i>Plaid Brotherhood</i>.</p>
            </section>
            <section class="chapter-timeline" aria-label="Chapter milestones"><ol>
                <li><h2>1916</h2><p>Robert Lee Edward Wildman and forty-five others establish Delta Sigma at Carnegie Tech.</p></li>
                <li><h2>1920</h2><p>The chapter enters the first Sweepstakes race with the four-wheeled Chariot.</p></li>
                <li><h2>2024</h2><p>Delta Sigma returns to the Greek Quad at 1085 Morewood.</p></li>
            </ol></section>
            <section class="prose">
                <h2>The archive</h2>
                <p>Our archive has thirty-nine chapter composites from 1953 to 2002. Sixteen appear in the home page’s opening sequence alongside recent chapter photos.</p>
                <p>Dave Jamroga helped digitize the photos at Carnival 2025, and Recorder and historian Tom&aacute;s Gon&ccedil;alves continues the work. The full roster, badge №1 to №1580, is at <a class="text-link" href="https://www.sigmanuds.org/">sigmanuds.org</a>.</p>
                <p>Delta Sigma competed in Booth in earlier decades; the chapter does not compete today.</p>
            </section>
            <section class="archive">
                <ol>
                    <li>
                        <img src="images/archive/1953.webp" alt="The chapter composite for 1953" width="620" height="440" loading="lazy"><b>1953</b>
                    </li>
                    <li>
                        <img src="images/archive/1962.webp" alt="The chapter composite for 1962" width="620" height="440" loading="lazy"><b>1962</b>
                    </li>
                    <li>
                        <img src="images/archive/1971.webp" alt="The chapter composite for 1971" width="620" height="440" loading="lazy"><b>1971</b>
                    </li>
                    <li>
                        <img src="images/archive/1985.webp" alt="The chapter composite for 1985" width="620" height="440" loading="lazy"><b>1985</b>
                    </li>
                    <li>
                        <img src="images/archive/1997.webp" alt="The chapter composite for 1997" width="620" height="440" loading="lazy"><b>1997</b>
                    </li>
                    <li>
                        <img src="images/archive/2002.webp" alt="The chapter composite for 2002" width="620" height="440" loading="lazy"><b>2002</b>
                    </li>
                </ol>
                <p class="caption">Six of the thirty-nine surviving composites.</p>
            </section>
            <!-- Editorial: Photographs for 1916 through to the 1940s, and for 2003 onward. The composites cover 1953 to 2002; everything either side of that is still missing. -->
        `,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "traditions.html", title: "Traditions",
        kicker: "Experiences", h1: "Chapter traditions",
        standfirst: "Buggy, Greek Sing, Spring Carnival, Retreat and Formal are part of our year at CMU.",
        sub: "traditions",
        body: `            <section class="cards">
                <article>
                    <img class="shot" src="images/buggy-race.webp" alt="A black buggy at speed with the crowd blurred behind it" width="1500" height="958" loading="lazy">
                    <h3>Buggy</h3>
                    <p>We build and race buggies as ESP Racing, with brothers working as builders, pushers and drivers.</p>
                    <a class="text-link" href="buggy.html">More on Buggy</a>
                </article>
                <article>
                    <img class="shot" src="images/chapter-2026-greek-sing-performance.jpg" alt="Beauty and the Beast at Spring Greek Sing, March 2026" width="6000" height="4000" loading="lazy">
                    <h3>Greek Sing</h3>
                    <p>We put on a musical with other chapters and raise money through Greek Sing.</p>
                    <a class="text-link" href="greek-sing.html">More on Greek Sing</a>
                </article>
                <article>
                    <img class="shot" src="images/chapter-2026-buggy-practice.jpg" alt="An ESP Racing buggy and pusher at practice, March 2026" width="5184" height="3888" loading="lazy">
                    <h3>Spring Carnival</h3>
                    <p>Alumni come back for the races, meals at the house and our Carnival picnic.</p>
                </article>
            </section>
            <section class="prose">
                <h2>Chapter events</h2>
                <p>We also hold Unity dinners and paint the Fence.</p>
                <p>Delta Sigma competed in Booth in earlier decades. Read more in our <a class="text-link" href="history.html">chapter history</a>.</p>
            </section>

            <section class="personal-story">
                <img class="shot" src="images/formal26_2.jpeg" alt="Brothers together in suits at Spring Formal in 2026" width="600" height="400" loading="lazy">
                <div><h2>Retreat and Formal</h2><p>For Retreat, we head to rural Pennsylvania for a barbecue and games. Formals are a night out with brothers and guests.</p><a class="text-link" href="brotherhood.html">Life with the chapter</a></div>
            </section>
            <section class="cta"><h2>Come meet us.</h2><div><p>Come by 1085 Morewood and ask about Buggy, Greek Sing or life at the house.</p><a class="button" href="rush.html">Meet the brothers</a></div></section>`,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "buggy.html", title: "Buggy",
        kicker: "Experiences", h1: "ESP Racing",
        standfirst: "We build and race buggies for Carnegie Mellon’s Sweepstakes.",
        sub: "traditions",
        body: `            <section class="figure">
                <img class="shot" src="images/buggy-race.webp" alt="A black buggy at speed during Spring Carnival" width="1500" height="958" loading="lazy">
                <p class="caption">Our flagship Buggy, Jaeger, blitzing through its turn at Scaife Hall in 2023.</p>
            </section>
            <section class="prose">
                <p class="lead">Speeding through the hills since 1920.</p>
                <p>We currently race two buggies, <b>Jaeger</b> and <b>Krait</b>, and have a third under construction.</p>
                <p>Alumni still help with the buggies. Dicky came back to work on Jaeger’s brakes.</p>
            </section>
            ${chapterStory("buggy-season", "Practice and race day", [{"image": "buggy-push.webp", "width": 1000, "height": 750, "alt": "A brother pushing the ESP buggy during practice", "caption": "ESP Racing at practice, 2025–26 season.", "title": "Push practice", "text": "The team prepares the buggies and trains before Carnival. Brothers take part as builders, pushers and drivers."}, {"image": "buggy-trophy.webp", "width": 900, "height": 897, "alt": "The ESP Racing team with its fifth-place trophy", "caption": "The team celebrates its fifth-place finish in 2026.", "title": "Fifth place, 2026", "text": "The men’s team finished fifth at Sweepstakes in 2026, its first men’s placing since 2022."}])}
            <section class="roster">
                <h2>2025&#8211;26 Team</h2>
                <ol>
                    <li>
                        <b>Luis Hierro</b><span>Buggy Chair and program manager</span>
                    </li>
                    <li>
                        <b>Colin Sherlock</b><span>Push Captain</span>
                    </li>
                    <li>
                        <b>Dylan Bonnano</b><span>Driver</span>
                    </li>
                </ol>
            </section>
            <!-- Editorial: The full roster beyond the three named in the Spring 2026 newsletter, the current season's results, and how a new member joins the team. The engraving on the 2026 Sweepstakes award is too small to read in the photo we have — worth confirming what it says. -->

            <section class="cta"><h2>Join ESP Racing.</h2><div><p>Ask us about building, pushing and the next season with ESP Racing.</p><a class="button" href="rush.html">Meet the brothers</a></div></section>`,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "greek-sing.html", title: "Greek Sing",
        kicker: "Traditions", h1: "Greek Sing",
        standfirst: "We put on musicals with other chapters and raise money through Greek Sing.",
        sub: "traditions",
        body: `            <section class="prose"><p>In spring 2026, we performed Beauty and the Beast with Tri Delta and Kappa Phi Lambda. That fall, we joined Alpha Chi Omega for Cinderella.</p></section>

            ${chapterStory("greek-sing-season", "Greek Sing, 2026", [{"image": "chapter-2026-greek-sing-performance.jpg", "width": 6000, "height": 4000, "alt": "The cast performing Beauty and the Beast at Spring Greek Sing, March 2026", "caption": "Beauty and the Beast with Tri Delta and Kappa Phi Lambda, Spring 2026.", "title": "First place overall show", "text": "The spring production earned first place overall show, second place philanthropy total and Philanthropy’s Choice from Cancer Bridges. The full event raised $33,000 across all participants."}, {"image": "gs-cinderella-3.webp", "width": 900, "height": 674, "alt": "The Cinderella cast performing together onstage", "caption": "Cinderella with Alpha Chi Omega, Fall 2026.", "title": "Second in philanthropy", "text": "The chapter returned to the stage that fall with Cinderella, performed with Alpha Chi Omega, and placed second in philanthropy."}])}

            <section class="cta"><h2>Take part in the next one.</h2><div><p>Meet the brothers and ask about performing, rehearsals and the work behind a show.</p><a class="button" href="rush.html">Meet the brothers</a></div></section>`,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "leadership.html", title: "Leadership",
        kicker: "Chapter life", h1: "Chapter officers",
        standfirst: "Brothers elect the officers who run chapter operations.",
        sub: null,
        body: `            <!-- Add approved officer portraits as they become available:
                 <div class="holder stone portrait"><img src="images/officers/first-last.webp" alt="First Last"></div>
                 Photos are cropped to a square, so keep the face near the centre. About 800px wide is plenty. -->
            <section class="roster">
                <h2>Executive team</h2>
                <ol>
                    <li>
                        <div class="holder stone portrait">
                            <img src="images/officers/joshwang.png" alt="Joshua Wang">
                        </div>
                        <b>Joshua Wang &apos;28</b><span>President / Eminent Commander</span><em>Josh is from Guangzhou, China, and studies Computational Finance and Computer Science. Outside Sigma Nu, you’ll usually find him with the rowing team.</em>
                    </li>
                    <li>
                        <b>Henry Kane &apos;29</b><span>Vice President / Lieutenant Commander</span><em>Henry is a theater major from Andover, Massachusetts. He helps coordinate the chapter’s internal operations.</em>
                    </li>
                    <li>
                        <div class="holder stone portrait">
                            <img src="images/officers/mikejoyce.png" alt="Mike Joyce">
                        </div>
                        <b>Michael Joyce &apos;28</b><span>Treasurer</span><em>Michael manages our budget and finances.</em>
                    </li>
                    <li>
                        <b>Evan Kuo &apos;29</b><span>Chaplain</span><em>Evan looks after brotherhood and chapter ceremonies.</em>
                    </li>
                    <li>
                        <b>Colin Hairabedian &apos;29</b><span>Marshal</span><em>Colin guides candidates through the joining process.</em>
                    </li>
                    <li>
                        <b>Jet Li &apos;30</b><span>Recorder</span><em>Jet keeps our records and documents chapter activities.</em>
                    </li>
                </ol>
            </section>
            <section class="roster alt">
                <h2>Chapter officers</h2>
                <ol>
                    <li>
                        <b>Santiago Lisa &apos;27</b><span>Alumni Chair</span><em>Santiago keeps us in touch with alumni.</em>
                    </li>
                    <li>
                        <b>Luis Hierro &apos;27</b><span>Buggy Chair</span><em>Luis coordinates ESP Racing.</em>
                    </li>
                    <li>
                        <b>Anthony Perugini</b><span>Rush Chair</span><em>Anthony helps prospective members meet the brothers and learn about joining.</em>
                    </li>
                </ol>
            </section>
            <section class="figure">
                <img class="shot" src="images/fsl-awards.webp" alt="Brothers on stage at the Tartan FSL Awards holding certificates" width="900" height="608" loading="lazy">
                <p class="caption">Brothers at the Tartan FSL Awards, February 2026.</p>
            </section>

            <!-- Editorial: add each officer’s approved interests, major and portrait when available. Roster preserved from the December 2026 chapter update. -->`,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "scholarship.html", title: "Scholarship",
        kicker: "Scholarship", h1: "Scholarship",
        standfirst: "We were recognized for academics at the 2026 Tartan FSL Awards.",
        sub: null,
        body: `            <section class="prose">
                <p>At the Tartan FSL Awards in February 2026, we received the <b>Academic Excellence Award</b> and <b>Spring '25 New Member Academic Achievement</b>. Michael Alayon also received the <b>Emerging Leaders</b> award.</p>
                <p>We added a library space for studying at the house in fall 2025.</p>
            </section>

            <section class="figure">
                <img class="shot" src="images/fsl-awards.webp" alt="Brothers on stage at the Tartan FSL Awards holding certificates" width="900" height="608" loading="lazy">
                <p class="caption">The Tartan FSL Awards, February 2026.</p>
            </section>

            ${cta("Visit the house", "Ask the brothers about academics and life at Carnegie Mellon.", "Meet the brothers", "rush.html")}
            <!-- Editorial: Chapter GPA, study hours, and the tutoring or mentoring arrangements between years. Note that “Scholarship” here means academic performance, not money awarded — if the chapter does award money, that needs its own section. -->
        `,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "career.html", title: "Careers",
        kicker: "Careers", h1: "Careers",
        standfirst: "Brothers and alumni work across technology, finance, engineering, research and more.",
        sub: null,
        body: `            <section class="companies" aria-labelledby="companies-title">
                <div class="companies-intro"><h2 id="companies-title">Where brothers have gone</h2><p>Companies, labs, universities and public-service organizations where brothers and alumni have worked, served and studied.</p></div>
                <div class="company-filter-bar" id="company-filter-bar" hidden>
                    <div class="company-filters" role="group" aria-label="Filter placements by category">
                        ${CATEGORIES.map(category => `<button type="button" data-company-filter="${category}" aria-pressed="${category === "All"}" aria-controls="company-results">${category}</button>`).join("\n                        ")}
                    </div>
                    <label class="company-category-mobile" for="company-category">Category<select id="company-category" aria-controls="company-results">${CATEGORIES.map(category => `<option value="${category}">${category}</option>`).join("")}</select></label>
                    <label class="company-search" for="company-search">Search organizations<input type="search" id="company-search" placeholder="Search by name" autocomplete="off" aria-controls="company-results"></label>
                    <p class="company-filter-count" id="company-filter-count" role="status" aria-live="polite" aria-atomic="true">${COMPANIES.length} organizations</p>
                </div>
                <ul class="company-names" id="company-results">${COMPANIES.map(c => `<li data-company-categories="${c.categories.join("|")}" data-company-name="${esc(c.name)}"><div class="company-logo${c.tone ? ` company-logo--${c.tone}` : ""}"><img src="images/companies/${c.logo}" alt="${esc(c.name)}" width="${c.width}" height="${c.height}" loading="lazy" decoding="async"></div></li>`).join("\n") }</ul>
                <p class="company-empty" id="company-empty" hidden>No organizations match. Try another name or category.</p>
                <div class="company-more" id="company-more" hidden><button type="button" class="button" aria-controls="company-results">Show more organizations</button></div>
            </section>
            <section class="prose">
                <p class="lead">Alumni still come back.</p>
                <p>More than fifty alumni came back for Carnival in 2026. Alumni still help with the house and buggy. Dicky came back to work on Jaeger’s brakes.</p>
                <p>CMU Fraternity and Sorority Life recognized the chapter for alumni engagement in 2023.</p>
            </section>

            <section class="figure">
                <img class="shot" src="images/grad-lawn.webp" alt="Seniors on the lawn holding a friend sideways across the front of the group" width="1200" height="800" loading="lazy">
                <p class="caption">Senior send-off, Class of 2024.</p>
            </section>

            <section class="cards">
                <article><img class="shot" src="images/grad-2023.webp" alt="The Class of 2023 in caps, gowns and Sigma Nu stoles" width="1200" height="824" loading="lazy"><h3>Class of 2023</h3><p>In stoles outside the ceremony.</p></article>
                <article><img class="shot" src="images/grad-sendoff.webp" alt="The Class of 2024 in stoles in front of a carved stone doorway" width="1200" height="800" loading="lazy"><h3>Class of 2024</h3><p>Senior send-off at the end of the year.</p></article>
                <article><div class="award-certificate"><img src="images/objects/alumni-award-source.jpg" alt="Certificate of Fraternity and Sorority Life Excellence for 2023 Alumni Engagement" width="1286" height="1286" loading="lazy" decoding="async"></div><h3>Alumni engagement</h3><p>Recognized by CMU Fraternity and Sorority Life, 2023.</p></article>
            </section>

            <section class="prose">
                <h2>Find a brother</h2>
                <p>Our full roster is located at <a class="text-link" href="https://www.sigmanuds.org/">sigmanuds.org</a>.</p>
                <p>Alumni can also join our <a class="text-link" href="https://www.facebook.com/groups/382287891884198">Facebook group</a>.</p>
                <p>Alumni chapter: <a class="text-link" href="mailto:dssnalumnichapter@gmail.com">dssnalumnichapter@gmail.com</a><br>
                </p>
            </section>

            <section class="cta">
                <h2>Are you an alum?</h2>
                <div>
                    <p>Share a career update or a story from your time in the chapter.</p>
                    <a class="button" href="mailto:dssnalumnichapter@gmail.com">Email the alumni chapter</a>
                </div>
            </section>
        `,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "donate.html", title: "Donate",
        kicker: "Support the chapter", h1: "Donate",
        standfirst: "Support the house, ESP Racing and chapter events.",
        sub: null,
        body: `            <section class="prose pinegrow-ui-helper-relative">
                <p class="lead">Thank you for supporting Delta Sigma.</p>
                <p>Past gifts have paid for Spring Carnival events and merchandise, ESP Racing buggy development, and improvements to the house.</p>
                <p>You can donate through Carnegie Mellon&apos;s giving page. <b>Select &quot;Other&quot; in the designation box and enter &quot;Sigma Nu&quot;</b> so your gift reaches the chapter.</p>
                <p><a class="button" href="https://givenow.cmu.edu/campaigns/42524/donations/new?a=7656790">Give through CMU</a></p>
            </section>
            <section class="figure">
                <img class="shot" src="images/house-neon.webp" alt="A yellow Sigma Nu neon sign" width="1200" height="900" loading="lazy">
                <p class="caption">One of the autumn 2025 additions to the living room.</p>
            </section>
            <!-- Editorial: Confirm the CMU giving link still points at the right campaign before this page is promoted anywhere. Delta Sigma of Sigma Nu, Inc. is a 501(c)(3), so the tax-deductibility wording should be checked by whoever handles the chapter's filings. -->
            <section class="cta">
                <h2>Stay in touch</h2>
                <div>
                    <p>Send us your news, or let us know when you’ll be back on campus.</p>
                    <a class="button" href="mailto:dssnalumnichapter@gmail.com">Email the alumni chapter</a>
                </div>
            </section>
        `,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "rush.html", title: "Rush Spring 2027",
        kicker: "Sigma Nu at Carnegie Mellon", h1: "Rush Spring 2027",
        standfirst: "Rush Spring 2027. More info TBD. Find Sigma Nu at 1085 Morewood Avenue on Carnegie Mellon’s Greek Quad.",
        sub: null,
        intro: `            <section class="rush-campaign" aria-labelledby="rush-title">
                <div class="rush-campaign-copy">
                    <p class="rush-chapter">Sigma Nu at Carnegie Mellon</p>
                    <h1 id="rush-title"><span>Rush</span><span>Spring 2027</span></h1>
                    <p class="rush-status">More info TBD.</p>
                    <p class="rush-lead">Fill out the IFC interest form and come meet the brothers. We’ll post spring rush dates and events here.</p>
                    <div class="rush-actions"><a class="button" href="#rush-form">IFC interest form</a><a class="text-link" href="#visit">Visit the house</a></div>
                    <p class="rush-location"><a href="https://www.google.com/maps/search/?api=1&amp;query=1085+Morewood+Avenue+Pittsburgh+PA">1085 Morewood Ave &middot; Greek Quad</a></p>
                </div>
                <div class="rush-art"><p>Placeholder art</p></div>
            </section>`,
        body: `            <section class="rush-visit" id="visit" aria-labelledby="visit-title">
                <div>
                    <h2 id="visit-title">Come by 1085 Morewood.</h2>
                    <p>We’re on Carnegie Mellon’s Greek Quad. Email us to arrange a visit or ask about spring rush.</p>
                    <p>You don’t need to know anyone here. Come meet us and see the house.</p>
                    <div class="rush-actions"><a class="button" href="mailto:sigmanucmu@gmail.com?subject=Spring%202027%20Rush">Email us</a><a class="text-link" href="https://www.google.com/maps/search/?api=1&amp;query=1085+Morewood+Avenue+Pittsburgh+PA">Get directions</a></div>
                </div>
                <figure><img class="shot" src="images/chapter-2026-greek-sing-brothers.jpg" alt="Brothers smiling together at Greek Sing, March 2026" width="2880" height="2160" loading="lazy"><figcaption>At Greek Sing, March 2026.</figcaption></figure>
            </section>

            <section class="rush-registration" id="rush-form" aria-labelledby="rush-form-title">
                <div class="rush-form-intro">
                    <h2 id="rush-form-title">Interested in rushing?</h2>
                    <p>Fill out CMU’s fraternity interest form. Select Sigma Nu in the chapter list if you’d like to hear from us.</p>
                    <p class="rush-form-provider">This is the IFC form, hosted by ChapterBuilder.</p>
                    <p class="rush-form-fallback"><a class="text-link" href="${esc(IFC_FORM_URL)}" target="_blank" rel="noopener noreferrer">Open the form in a new tab</a></p>
                    <p class="rush-form-mobile-note">This page will stay open while you fill out the form.</p>
                    <nav class="rush-explore" aria-label="Get to know Sigma Nu">
                        <p>Get to know us</p>
                        <span class="rush-form-provider">Links open in a new tab.</span>
                        <a href="brotherhood.html" target="_blank" rel="noopener">Chapter life</a>
                        <a href="traditions.html" target="_blank" rel="noopener">Buggy, Greek Sing and more</a>
                        <a href="career.html" target="_blank" rel="noopener">Careers</a>
                    </nav>
                </div>
                <div class="rush-form-content">
                    <iframe class="rush-form-frame" src="${esc(IFC_FORM_URL)}" title="CMU IFC fraternity recruitment interest form" width="100%" height="1650" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
                </div>
            </section>

            <section class="prose rush-questions" aria-labelledby="rush-questions">
                <h2 id="rush-questions">Before you come by</h2>
                <div class="questions">
                    <details><summary>When is spring rush?</summary><p>More info TBD. We’ll post the Spring 2027 dates and events here and on <a href="https://www.instagram.com/sigmanucmu/">Instagram</a>.</p></details>
                    <details><summary>Do I need to know someone?</summary><p>No. Open rush events are a chance to meet us. You can also email us to arrange a visit.</p></details>
                    <details><summary>Where do I go?</summary><p>1085 Morewood Avenue, on Carnegie Mellon’s Greek Quad. Email <a href="mailto:sigmanucmu@gmail.com">sigmanucmu@gmail.com</a> to arrange a visit.</p></details>
                    <details><summary>What should I ask about?</summary><p>Whatever you want to know: Buggy, Greek Sing, Retreat, formals, the house or alumni. Our Rush Chair can explain dues, eligibility, time commitments and how joining works.</p></details>
                </div>
            </section>

            <section class="cta">
                <h2>Meet the brothers.</h2>
                <div>
                    <p>Fill out the IFC interest form, or email us to arrange a visit to 1085 Morewood.</p>
                    <div class="rush-actions"><a class="button" href="#rush-form">IFC interest form</a><a class="text-link" href="mailto:sigmanucmu@gmail.com?subject=Spring%202027%20Rush">Email us</a></div>
                </div>
            </section>
`,
    },
];

for (const p of PAGES) writeFileSync(p.file, responsiveImages(page(p)).replace(/[\t ]+\n/g, "\n"));

/* index.html is hand-written, but its asset links still need the same
   versioning, so patch them in place. */
if (!process.argv.includes("--inner-only")) {
let home = readFileSync("index.html", "utf8");
const before = home;
home = responsiveImages(home);
home = home.replace(/<!-- HOME_NEWS_START -->[\s\S]*?<!-- HOME_NEWS_END -->/, `<!-- HOME_NEWS_START -->\n${NEWS.slice(0, 2).map(newsCard).join("\n")}\n                        <!-- HOME_NEWS_END -->`);
home = home
    .replace(/href="css\/base\.css(\?v=[a-f0-9]+)?"/g, `href="${ver("css/base.css")}"`)
    .replace(/href="css\/home\.css(\?v=[a-f0-9]+)?"/g, `href="${ver("css/home.css")}"`)
    .replace(/src="js\/home\.js(\?v=[a-f0-9]+)?"/g, `src="${ver("js/home.js")}"`);
if (home !== before) {
    writeFileSync("index.html", home);
    console.log("index.html asset versions updated");
}
}
console.log(`generated ${PAGES.length} pages`);
console.log(PAGES.map((p) => p.file).join("  "));
