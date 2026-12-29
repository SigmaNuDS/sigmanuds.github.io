# Website review

The placement grid contains 92 organizations with no visible name captions.
Its default order is curated for a CMU recruiting audience, and all category
filters retain the same order. Search, expansion and keyboard controls were
exercised in the browser; logo alt text retains every organization name.

The review covered all fourteen public HTML pages on desktop (1440×900) and
phone (390×844). Three independent agent passes examined the home/identity
direction, ten inner content pages, and Careers/Leadership/Rush. The root pass
integrated the findings and checked the shared flow.

Careers, Leadership and Rush were additionally rendered at 320×720, 768×1024
and 1024×768. The 320px checks included reduced motion and enlarged text.
The home page also received the five-width review and an 844×390 short-screen
check. Mobile menu/keyboard return, recruitment details and the optional sound
toggle were exercised in the browser. Audio decoding and levels were checked;
the generated cue was not auditioned in an audio-capable review environment.

## Evidence

Working captures and machine findings are under `.taste-skill/look/`:

- `final-fraternity/` and `final-short/`: integrated home and short-screen checks.
- `reviewer-newlogos/`: identity, object use and home composition.
- `review-tech-*/`: Brotherhood, Traditions, Buggy, Greek Sing, Values, Service,
  Scholarship, History, Donate and News at desktop/phone sizes.
- `review-finance-{career,leadership,rush}/`: the five-width inner-page review.
- `review-finance-{career,leadership}-confirm/`: sequential asset rechecks.

The initial simultaneous captures reported transient first-pass image/font
request failures. Sequential checks loaded the assets correctly, and direct
requests returned HTTP 200. These did not establish broken image paths.

## Changes made from the critique

- Made Careers explicit in navigation and the page title; included all fourteen
  supplied companies/institutes with real logos and restrained sizing.
- Shortened the Leadership heading and aligned every roster entry to its top,
  removing gaps caused by mixing entries with and without portraits.
- Replaced repeated image/text rows with complete responsive story panels.
  Removed duplicate Greek Sing prose and duplicated Service photo cards.
- Corrected the Philanthropy's Choice attribution and unrelated imagery.
  Replaced History's empty placeholder boxes with a typographic timeline.
- Kept Values and Scholarship concise, with direct next steps and supported
  facts. Removed generic marketing language and repeated claims.
- Preserved full photograph frames, added responsive image variants, and kept
  decorative chapter objects away from reading text.
- Used discrete contrasting hero/header skins, separated sound controls from
  primary actions, and retained reduced-motion and script-failure fallbacks.

Static checks covered local links, fragment anchors, image paths/alternatives,
unique IDs and one H1 across all fourteen pages. Node syntax checks and repeat
generation checks passed. This was a visual, functional and static review;
no Lighthouse score or Core Web Vitals result was measured.

## Remaining chapter input

- Individual alumni profiles: approved names, class years, roles and stories.
- The Spring 2027 rush schedule and current recruitment details. The campaign
  page states “More info TBD”; the Fall 2026 schedule remains in source notes.
- The external CMU giving flow was not confirmed end to end because it
  presented a Cloudflare challenge. That does not establish a broken link.

Final flag containment was also checked from the rendered cutout bounds at 320×720, 390×844, 768×1024, 1024×768, 1440×900, 1920×1080 and 844×390. The complete subject fits horizontally and clears the fixed header in each pinned hero composition.

## Expanded Careers list and hosting cross-check

The chapter supplied an additional placement list. Careers now contains 92
distinct organizations, combining the original 15 with 77 additions. Explicitly
unconfirmed names, unnamed employers and seven unresolved identities are held
in `Resources/chapter/CAREERS.md`. Current and historical work, service and study
are described together without inventing individual roles or placement rates.

Three agents independently collected and reviewed real logos, provenance,
categories, dimensions and responsive behavior. All 92 marks rendered in the
combined visual review. Improvements included legible reverse tiles, balanced
symbol sizes, a current Carlyle wordmark, a vector Boeing mark and larger
Envestnet artwork. No visible company-name captions were added.

Category filters now include Research, Healthcare, Public Service and Arts.
Name search, punctuation-insensitive matching, readable empty states and groups
of 24 keep the longer wall manageable. Desktop buttons and the phone's native
select share the same state. All 92 entries remain present without JavaScript.

Functional checks covered expansion 24 → 48 → 72 → 92, preserved button focus,
filters, combined search/category behavior, former-name search and no matches.
Responsive checks covered 1440, 1024, 768, 390 and 320 pixels, reduced motion
and enlarged root text. The 320px check led to a wrapping header mark and
stacked search controls. Local links, image alternatives, unique IDs, syntax
and repeated generation passed across all fourteen pages.

Hosting was cross-checked against GitHub settings and the older public site.
`sumtingbigwang/dssnweb` publishes separately at
`https://sumtingbigwang.github.io/dssnweb/`. The original public site is
`https://sigmanuds.github.io/`, deployed from `SigmaNuDS/sigmanuds.github.io`
main `/`. The authenticated account has read-only access to that repository;
publication there requires a maintainer-merged release PR or write access.

## Spring 2027, copy and mobile revisions

The existing Rush page now leads with Spring 2027 and “More info TBD,” a block
labeled “Placeholder art,” and direct links to visit, contact and Instagram. No dates,
events or sign-up links were invented. Its dedicated stylesheet keeps the
campaign treatment separate from the shared chapter pages.

The site-wide copy pass removed the rejected house paragraph, the major-list
sentence and skits references. Chapter activities, officers, alumni and giving
are described in direct first-person language. Generic news detail sentences
were removed while results, dates and sources were preserved.

All sound UI, playback code, cue dispatch and the audio asset were removed.
Portrait home heroes now allocate separate rows to location, complete artwork,
title and invitation. Measurement checks covered 28 actual scroll states across
seven viewport sizes, plus reduced-motion and no-JavaScript fallbacks. The full
flag remains visible and the title no longer overlaps the knight's base.

The Careers certificate uses an untouched 1286px source photograph with a
verified CSS crop excluding the hand. Every printed word and the complete
CMU seal remain original. A generated reconstruction was rejected. The separate
generated ice/serpent artwork was subsequently removed at the chapter's request.

## Chapter feedback and recent photographs

The custom “Dare to be” draft headline was replaced with “Love. Honor. Truth.”
The hero retains the landscape-to-isolated-knight sequence, with separate text
and artwork space at phone sizes. The values are not presented as a newly
invented chapter motto.

Home and Brotherhood now describe dinners, games, conversations, nights out
and looking out for each other, rather than measuring brotherhood by class
size or major counts. Careers uses “Our full roster is located at …”. The
2026 Carnival attendance comes from the newly supplied chapter feedback;
the 2023 FSL recognition remains separately dated.

A visual review identified red disposable cups in the old cookout photograph
and the 2026 Carnival group photograph. Those frames were replaced in
the public pages, while original source photographs remain unchanged.

Three complete, unedited March 2026 photographs from the supplied albums now
show brothers together at Greek Sing, buggy practice and the Spring Greek Sing
performance. The site uses 480px, 960px and 1440px WebP variants. The practice
frame is labeled as practice rather than a Carnival race.

## IFC interest form

The chapter-supplied ChapterBuilder form renders successfully inside the Rush
page. Its visible title is “Fraternity Recruitment Interest Form” and Sigma Nu
is an available chapter choice. The provider's form and agreements remain
unchanged. No personal data was entered, no agreement was accepted and no
form was submitted during review.

The hero and closing invitation link directly to the registration section.
Chapter life, Experiences and Careers links open in new tabs beside the form,
so exploring the chapter preserves an in-progress registration. A direct form
link is always visible. Narrow screens use that full-page form link in a new
tab rather than squeezing the provider's layout into a small iframe. The
desktop/tablet iframe has an accessible title and loads lazily.

