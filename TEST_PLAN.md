# Test Plan — Expected Future Outcomes

**Week 7 preparation only. Do not claim actual passes or implement features to complete this document.** Fill exact planned inputs and expected visible results for your three thematic records. Execution, real observations, and any eventual deployment checks belong to Week 8.

- Character/site: PixelDex
- Planned three titles:
  - Charmander
  - Charmeleon
  - Charizard
- Execution status: **Not built / planned**. Actual observations will be recorded in Week 8.
- My one-match query and title/count: `charizard` → Charizard → count 1
- My multiple-match query and titles/count: `char` → Charmander, Charmeleon, Charizard → count 3
- My no-match query: `pikachu` → count 0

## Planned form checks

Keep the required outcomes below and add your exact values/wording. A nickname is required; the title query is optional.

| Future action/input | Required expected outcome | My exact planned input/result detail |
|---------|---------|---------|
| Initial interactive page | All three records/count 3, no personalized greeting | Three Pixelmon records visible, count displays 3, greeting area is empty |
| Submit empty nickname with any query | Helpful feedback, greeting cleared, all three/count 3 restored, query search not run | Nickname: empty, Query: char, feedback displays "Please enter a trainer nickname.", count remains 3 |
| Submit spaces-only nickname | Same invalid state; JavaScript trim/validation handles it | Nickname: `"   "`, Query: charizard, same validation message, all three records displayed |
| Submit valid nickname surrounded by spaces | Trimmed nickname in safe greeting; current query applied | Nickname: `" Ash "`, Query: charizard, greeting displays "Welcome, Ash!" |
| Valid nickname plus one-match query | Exactly my matching title/count 1 | Nickname: Ash, Query: charizard, Charizard displayed, count 1 |
| Valid nickname plus multiple-match query | Exactly my matching titles/count | Nickname: Ash, Query: char, Charmander, Charmeleon, and Charizard displayed, count 3 |
| Valid nickname plus no-match query after a match | Old rows removed, count 0, recovery feedback; form remains usable | Query: pikachu, no records displayed, count 0, feedback suggests trying a different search |
| Valid nickname plus mixed-case/outer-space query | Same matches as normalized query | Query: `"  ChAr  "`, returns Charmander, Charmeleon, and Charizard, count 3 |
| Valid nickname plus empty query after filtering | All three restored; new returned array | Query: empty string, all three Pixelmon records displayed, count 3 |
| Valid nickname plus spaces-only query | Same all-three state | Query: `"     "`, all three Pixelmon records displayed, count 3 |
| Valid then invalid nickname with a query that otherwise matches | Old greeting cleared, helpful feedback, all three restored, no query search | After a successful search, submit an empty nickname and query char; greeting clears and all records return |
| Nickname `<b>Sky</b>` with a valid query | Literal characters in greeting, not interpreted HTML | Greeting displays `Welcome, <b>Sky</b>!` as plain text |
| Repeat matching/no-match/empty-query submissions | Current rows/count only; no stale/duplicate rows; source stays three | Results always match the current submission and never accumulate duplicate rows |
| Press Enter in form | Same submit behavior as native button, no reload/navigation | Enter key performs the same action as clicking the Search button |
| Search function called with supplied collection/query | Explicit loop builds a new result array; no source edits or DOM changes inside search | Original `pixelmonRecords` array remains unchanged after every search |

## Planned page, keyboard, and layout checks

| Future check | Expected outcome to describe with my design |
|---------|---------|
| All three pages and shared navigation | Home, Pixelmon World, and PixelDex Search pages are reachable through shared navigation and allow users to return between sections |
| Images/content credits and alternatives | Featured Pixelmon image includes descriptive alternative text, caption, and source credit where appropriate |
| Form label association and polite status | Visible labels match all form controls; feedback and result-count updates are easy to identify |
| Tab/keyboard/focus | Navigation links, form controls, and buttons are reachable with the keyboard and display visible focus indicators |
| 320 and 1280 CSS pixels | Content remains readable and usable without horizontal scrolling at both screen sizes |
| Console through initial/valid/invalid/no-match/repeat | No unexpected JavaScript errors appear during planned interaction flows |

## Planned invalid-path trace check

How I will verify that an invalid nickname restores all three without calling query search:

1. Submit a valid trainer nickname and matching query.
2. Confirm filtered Pixelmon results are displayed.
3. Submit an empty or spaces-only nickname while leaving the query in place.
4. Verify the previous greeting is cleared.
5. Verify a validation message appears explaining that a trainer nickname is required.
6. Verify all three original Pixelmon records are displayed again.
7. Verify the count returns to 3.
8. Verify the query does not filter records while the nickname is invalid.
9. Verify the form remains usable so the user can correct the nickname and submit again.

This is one shared test plan for the capstone. Do not create another test report, rerun completed Week 6 tests, add a required Clear-button case, or fabricate observed results for preparation credit.

[Back to README](README.md)