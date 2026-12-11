# Project specification — fictional-character site

**Week 7 preparation: complete this plan; implementation remains pending.** Exactly three pages, one coherent form, and the same public `level1-capstone` repository continue into Week 8. Do not copy the private teacher implementation.

## Character, visitor, and smallest useful product

- Site title and fictional character: PixelDex
- Character is original / existing; source and planned credit if existing: PixelDex is an original fan-created database concept inspired by the Pixelmon Minecraft mod. Pixelmon content and images will be credited to their respective creators when used.
- Intended visitor and problem/interest: Players looking up information about Pixelmon species, types, and encounters.
- User story ("As a ..., I want ..., so that ..."): As a Pixelmon trainer, I want to search Pixelmon by name so that I can quickly find information about creatures I encounter in the game.
- MVP — the smallest useful version: Three pages, shared navigation, three Pixelmon records, trainer nickname validation, Pixelmon name search, and result rendering.
- What I will postpone/exclude: Multiple filters, saved favorites, user accounts, team-building tools, and ratings.

## Exactly three pages — content and navigation plan

Describe planned content only. Keep the HTML placeholders unchanged apart from appropriate title/heading/pending text; do not implement these sections or links this week.

| File | Required purpose | My planned content |
|------|------|------|
| `index.html` | Home and character profile | Introduction to PixelDex, what PixelDex does, featured Pixelmon image, credits, and search overview |
| `story.html` | Story/world; gallery optional | Information about the Pixelmon world, biomes, spawning locations, PixelDex research notes, and optional gallery |
| `interactive.html` | One coherent Activity/Mission Finder form | Trainer nickname field, Pixelmon search field, greeting area, result count, feedback messages, and Pixelmon cards |

Plan at least one meaningful image for the completed site; no image download or implementation is required this week. A complete gallery is optional.

Use a one-line text layout for each rough wireframe, such as header/navigation → main sections → footer. No design tool, exported image, or extra essay is needed.

- Home/profile rough wireframe: Header → Navigation → PixelDex Introduction → Featured Pixelmon → Information Section → Credits → Footer
- Story/world rough wireframe: Header → Navigation → Pixelmon Overview → Biomes & Spawn Locations → Research Notes → Optional Gallery → Footer
- Interactive rough wireframe (form, feedback, results): Header → Navigation → PixelDex Search Form → Greeting → Feedback → Result Count → Pixelmon Results → Footer
- Shared navigation I will implement in Week 8: Home | Pixelmon World | PixelDex Search
- Shared stylesheet/script paths: `css/style.css`, `js/script.js`
- Readability at 320/1280, semantic structure, labels, visible focus, polite feedback: Semantic headings, form labels, keyboard navigation, responsive layout, visible focus indicators, and accessible feedback messages.
- Outside text/image/character sources and planned credits: Pixelmon content and images will be credited to their respective creators. Any outside images will be credited in captions and documentation.

## Three fictional records — one consistent shape

Plan your own thematic values. Keep `title` and `topic` as strings and `minutes` as a number. Use titles with one-match and multiple-match query possibilities. This is Markdown planning data, not JavaScript implementation.

| Record | title (string) | topic (string) | minutes (number) |
|---------|---------|---------|---------|
| 1 | Charmander | Fire Type | 20 |
| 2 | Charmeleon | Fire Type | 25 |
| 3 | Charizard | Fire/Flying Type | 35 |

- Exact one-match query and expected title/count: `charizard` → Charizard → count 1
- Exact multiple-match query and expected titles/count: `char` → Charmander, Charmeleon, Charizard → count 3
- Exact no-match query and expected count: `pikachu` → count 0

## One form — validation, search, and visible state

Plan a **required trainer nickname** and an **optional Pixelmon title query** together. Put `novalidate` on the planned form so the browser does not stop submission before JavaScript trims/validates the nickname. The nickname remains a required application rule.

| Starting condition/action | Required future behavior | My planned wording/element/function names |
|------------|------------|------------|
| Initial page | All three records and count 3; no personalized greeting yet | resultsContainer, resultCount |
| Empty or spaces-only nickname, even after a valid submission | Clear old personalized greeting, show helpful feedback, restore all three/count 3, and do not run query search | trainerNickname, feedbackMessage |
| Valid nickname with surrounding spaces | Use the trimmed nickname as safe literal greeting text; apply current query | greetingMessage |
| Valid nickname plus a matching query | Show only matching records and their count | searchPixelmon() |
| Valid nickname plus no-match query | Remove old rows, show zero count and useful recovery feedback | renderPixelmon() |
| Valid nickname plus empty/spaces-only query | Return/render all three records in a new array | searchPixelmon() |
| Repeated submit or Enter | Prevent default navigation; read current values; replace prior rows; preserve source | handleSubmit() |

- Planned parameterized search name/parameters/return: `searchPixelmon(records, query)` → returns a new filtered array
- Search pattern: trim/lowercase query, compare lowercased `title.includes(...)`, explicit `for...of` loop and `push`, return a new array, no source mutation or DOM updates inside search.
- Planned renderer name/parameter: `renderPixelmon(results)`
- Render pattern: clear once before loop, create fresh elements, set `textContent`, append, count supplied results, and provide polite no-match feedback.
- Planned submit handler and current-value flow: `handleSubmit(event)` → preventDefault → read current values → validate nickname → generate greeting → search records → render results.
- Explicit Clear button: optional and ungraded; it is not part of this required preparation contract.

## Observable acceptance criteria

These supplied baseline criteria are the common target. Customize the content/data and exact expected values in the sections above and `TEST_PLAN.md`; do not write another criteria essay. They are future targets, not claims of actual passes.

| Baseline criterion | Expected future result |
|------------|------------|
| Three-page site | Home/profile, Pixelmon world, and one interactive page use meaningful content and shared navigation. |
| Content and access | At least one meaningful Pixelmon image is planned for the completed site; sources are credited; images have useful alternatives/captions; pages are readable at 320/1280 with semantic structure and visible keyboard focus. |
| Initial and invalid nickname | Initial display has all three/count 3. Blank/spaces nickname clears old greeting, shows help, restores all three, and does not run query search, including after a valid search. |
| Valid greeting and title search | Trimmed nickname appears as safe text. My exact one/multiple/no-match queries display the expected titles/counts and useful zero-result feedback. |
| Normalization and optional query | Case/outer spaces do not change matches; valid nickname plus empty/spaces query returns all three in a new array. |
| Repeat and data flow | Enter/submit stays on the page, reads current input, uses a pure parameterized explicit loop, preserves source records, and replaces old rows with a count matching received results. |

## Scope boundaries and unresolved question

- Features deliberately excluded: User accounts, databases, APIs, local storage, advanced filtering, sorting, backend services, external frameworks, and authentication systems.
- One question for instructor review: Is a partial title search using `includes()` sufficient for the title-search requirement, or should exact matches also be demonstrated?

No functional implementation or live deployment is due in Week 7. APIs, storage, backend/accounts/payments/frameworks, and new packages are outside the required scope. Week 8 deadline, final rubric, and defense logistics are to be announced.

[Back to README](README.md)