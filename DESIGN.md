# Delta Sigma — website direction

The site recruits any CMU student considering rush. It opens cinematically,
then becomes increasingly personal: people, shared experiences, life at the
house, alumni paths, recent chapter news, and an invitation to visit.
“Love. Honor. Truth.” brings the fraternity's values into the knight opening.
The supporting copy uses direct fraternity language. Real photographs carry
the personal sections; descriptions name shared experiences and supported facts.

## Color and type

| Token | Color | Use |
| --- | --- | --- |
| Ink | `#111310` | Dark scenes, navigation and body text |
| Old gold | `#C8A046` | Knight backdrop, section transitions and primary actions |
| White | `#FFFFFF` | Reading surfaces and text on dark scenes |
| Stone | `#E7E4DC` | Quiet secondary surfaces |
| Dark gold | `#715617` | Text links on white |

Old gold on white has insufficient text contrast. Use dark gold there;
use ink on old gold. Hero/header skins switch between fixed accessible
color pairs instead of mixing foreground and background through each other.

Besley supplies the display voice; Libre Franklin supplies body text and
controls. Both fonts are local WOFF2 assets. The hero uses heavier type;
personal section headings are smaller and lighter. Body text starts at 18px
with a 1.55 line height. Layouts recompose into single columns on phones.

## Motion

The loading montage uses real archive and chapter images, then opens into
the complete knight landscape. It can be skipped. Hero scroll progress is:

| Progress | Visible change |
| --- | --- |
| 0–10% | Landscape holds |
| 10–34% | “Love. Honor. Truth.” appears |
| 34–50% | Title and landscape hold together |
| 50–90% | Landscape dissolves; the cutout remains on gold |
| 90–100% | Isolated knight and invitation hold before chapter life |

Buggy and Greek Sing use photo-led desktop scenes; phones use ordinary
stacked content. Smaller entrances support the later personal sections.
Brotherhood, Buggy and Greek Sing also use the shared `story.css`/`story.js`
panels. Native scrolling carries each complete photo and its copy together;
short screens, portrait layouts and oversized panels remain in normal flow.
Reduced motion bypasses the montage, removes pinning and travel, and shows
readable content immediately. Without JavaScript, content remains visible
and mobile navigation becomes a list of links.

There are no sound controls or audio playback. The chapter requested removal
of the earlier sound experiment.

## Content maintenance

- `index.html` holds the home story. `build-pages.mjs` holds thirteen inner
  page templates. `careers.mjs` holds the extendable placement list supplied by
  the chapter. Careers stays explicitly named in navigation and the page title.
  Entries use real locally stored logos with accessible names. The logo-only
  grid supports category filters, name search and expansion in groups of 24.
  Research, Healthcare, Public Service and Arts supplement the original Tech,
  Engineering, Business and Quant categories. No-JS visitors see the full list.
- `news.mjs` holds verified news entries, newest first. Run
  `node build-pages.mjs` to refresh inner pages, home news and asset hashes.
  News and stories are maintained manually; no automation is installed.
- Current officer names, existing approved facts and available portraits
  preserve the December 2026 chapter update. Unknown bio details remain
  editorial notes rather than invented personal information.
- Individual recent-alumni stories and the Spring 2027 rush schedule still
  need chapter input. The Rush page says “More info TBD” and reserves a block
  labeled “Placeholder art,” followed by the chapter photograph and visit details.

The Careers logo wall follows an editorial order for CMU recruiting prominence.
It has no visible rank numbers or prestige tiers. Category filters retain that
same order. This is a presentation choice, not an objective comparison between
industries or a judgment about individual alumni.

`scripts/prepare-images.py` preserves original frames while producing smaller
responsive variants in `images/optimized/`. Its manifest records natural
dimensions, variants and source hashes. Run it before regenerating pages when
an image changes. The preparation script requires Pillow; the public site has
no image-processing runtime.

Small chapter-letter and neon cutouts were extracted from supplied chapter
photographs with imagegen and exported as optimized WebP assets. They are
decorative, remain clear of text and never carry essential information.
National Sigma Nu wordmarks use official assets. No finished asset came from
Higgsfield. Provenance records distinguish official logos from photo-derived
objects; no people, alumni outcomes or chapter insignia were invented.

Review scope and outstanding content are recorded in `REVIEW.md`. Performance
claims require separate measurements; this review does not establish Lighthouse
scores or Core Web Vitals.

For local review, run `python -m http.server 8765` from the repository and
open `http://localhost:8765/`.
