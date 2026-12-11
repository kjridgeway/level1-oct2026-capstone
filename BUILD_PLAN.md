# Build Plan and Walkthrough Takeaway

**Week 7 preparation: write the plan and brief takeaway here. Do not implement the site yet.** Use the same `level1-capstone` repository in Week 8. Its final deadline, grading rubric, and defense logistics will be announced separately.

## Future implementation order

Put small achievable tasks in dependency order. These are proposed steps, not completed-work claims or a fixed course calendar.

| Order | Planned small result | What I will check before moving on |
|---------|---------|---------|
| 1 | Three-page PixelDex content structure, navigation, credits, and shared file paths | All pages load correctly and navigation works between pages |
| 2 | Shared readable layout and navigation styling | Layout remains readable on desktop and mobile screen sizes |
| 3 | Three Pixelmon records and a pure normalized title search | All records display correctly and titles are consistent |
| 4 | Safe reusable renderer, result count, and initial display of all three records | Renderer replaces content safely and shows all three records on page load |
| 5 | Trainer nickname/search form submit, JavaScript validation, and normal/invalid paths | Valid submissions search correctly and invalid submissions show helpful feedback |
| 6 | Planned regression, keyboard, layout, and Console checks and repairs | No JavaScript errors, keyboard navigation works, and search results remain accurate |
| 7 | Eventual publication, README evidence, and explanation after Week 8 instructions | Site functions correctly and documentation matches implementation |

- One scope risk: Adding too many search filters could make the application harder to test, explain, and maintain.
- A smaller fallback that preserves the useful core: Limit searching to Pixelmon title matching only while keeping trainer nickname validation and result rendering.
- One feature I will postpone: Advanced filtering by type, biome, generation, or sorting options.

---

## Trace the planned valid path

Use your intended element/function names. Explain: form submit/Enter → prevent default → read current nickname/query → trim nickname → valid decision → safe greeting → normalized title search → new returned array → renderer replaces rows → supplied-result count/feedback.

## My Planned Trace

The user enters a trainer nickname and optional Pixelmon search query into a form and submits it by clicking the submit button or pressing Enter.

1. The submit event is triggered.
2. JavaScript uses `preventDefault()` to stop the page from reloading.
3. The `handleSubmit()` function reads the current nickname value and search query value.
4. The trainer nickname is trimmed to remove leading and trailing spaces.
5. JavaScript checks whether the trimmed nickname contains text.
6. If valid, a personalized greeting is generated and displayed safely in `greetingMessage`.
7. The search query is converted to lowercase and trimmed.
8. The `pixelmonRecords` array remains unchanged as the source of truth.
9. The `searchPixelmon(records, query)` function creates a new filtered array by comparing the normalized query against normalized Pixelmon titles.
10. The `renderPixelmon(results)` function clears previous results and displays only matching Pixelmon records.
11. The `resultCount` element displays how many records were returned.
12. Feedback is shown to the user indicating the search completed successfully.

## Why empty/spaces-only query with a valid nickname shows all three

After trimming, an empty query contains no search text. Rather than filtering records out, the application returns all records from the original `pixelmonRecords` array. This allows visitors to view all available Pixelmon when no search term is provided.

## Where/how I will preserve the three-record source

The original `pixelmonRecords` array will remain unchanged in memory and will never be modified by the search process. Search results will be stored in a separate filtered array generated from the original source. This ensures the full set of three records can always be restored.

---

## Trace the planned invalid-nickname path

Explain: current nickname → trim → empty decision → clear old personalized greeting → helpful feedback → render full source/count 3 → leave handler without running query search. The query must not hide records when the required nickname is invalid.

## My planned trace

1. The form submit event occurs.
2. JavaScript reads the trainer nickname and Pixelmon query values.
3. The nickname is trimmed.
4. JavaScript determines the nickname is empty after trimming.
5. Any previous personalized greeting is cleared.
6. A helpful validation message explains that a trainer nickname is required.
7. The renderer displays the complete Pixelmon source array.
8. The count message shows all three records.
9. The event handler stops processing and does not run the title-search logic.

## Why clear old output and keep form controls usable

Clearing old personalized output prevents outdated or misleading information from remaining visible. Keeping the form controls active allows users to correct the nickname immediately without refreshing the page.

---

## Friday walkthrough — brief takeaway, no separate essay

- Route/date: Live teacher walkthrough / shared deck and guides, with date: TODO
- One useful takeaway about a decision or sequence: Validation should occur before the search operation so invalid user input does not affect search results.
- How it affects my plan: Trainer nickname validation will be handled first in the submit event before any filtering logic runs.
- Current file or starting point: Initial project structure inside the `level1-capstone` repository.
- Next concrete implementation step for Week 8: Create the three-record Pixelmon data array and design the reusable renderer function.
- One question for instructor/TA: Should title searching require exact matches, partial matches, or case-insensitive substring matching?

If called for Badge 3, save and leave current file, last observed result, and next step. Resume afterward. Keep interview prompts, scores, and other students' information private.

[Back to README](README.md)
