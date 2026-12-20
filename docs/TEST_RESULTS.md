# Test Results – Movie Watchlist

Tester: K.H. Kasuni Madeesha | Date: 20 Dec 2026 | Environment: Windows, Chrome, Node 24

## 1. API tests (Postman)

| ID | Test | Method / Route | Expected | Result |
|----|------|----------------|----------|--------|
| T1 | List movies | GET /api/movies | 200, array | Pass |
| T2 | Get one movie | GET /api/movies/:id | 200, movie | Pass |
| T3 | Mark watched and rate | PUT /api/movies/:id | 200, watchedDate set | Pass |
| T4 | Search by title | GET /api/movies?search=incep | 200, filtered | Pass |
| T5 | Invalid rating (15) | PUT /api/movies/:id | 400 | Pass |
| T6 | Missing title | POST /api/movies | 400 | Pass |
| T7 | Invalid status | PUT /api/movies/:id | 400 | Pass |
| T8 | Data persists after backend restart | GET /api/movies | 200, same data | Pass |
| T9 | Delete movie | DELETE /api/movies/:id | 200 | Pass |
| T10 | Get deleted movie | GET /api/movies/:id | 404 | Pass |
| T11 | Statistics (empty) | GET /api/statistics | 200, zero counts | Pass |
| T12 | Create movie with valid data | POST /api/movies | 201 | Pass |
| T13 | Statistics with data | GET /api/statistics | 200, correct counts | Pass |
| T14 | Delete test movie | DELETE /api/movies/:id | 200 | Pass |

## 2. Functional tests (UI)

| ID | Test | Expected | Result |
|----|------|----------|--------|
| F1 | Add a movie with valid data | Appears in All movies, success toast | Pass |
| F2 | Add a movie without a title | Error under the title field, not saved | Pass |
| F3 | Release year 1800 / duration -5 | Validation errors shown | Pass |
| F4 | Edit a movie | Changes saved and shown | Pass |
| F5 | Delete a movie | Confirmation, then removed | Pass |
| F6 | Toggle favorite | Appears in Favorites | Pass |
| F7 | Change status to Watched | Watched date set, appears in Watched | Pass |
| F8 | Rate 1-10 and clear rating | Rating shown or cleared | Pass |
| F9 | Write and save a review | Review persists after refresh | Pass |
| F10 | Search by title | List filters | Pass |
| F11 | Filter by genre, year, status, rating | Results combine correctly | Pass |
| F12 | No matching results | "No movies match your filters" | Pass |
| F13 | Filters kept after refresh | Same filters applied | Pass |
| F14 | Dashboard summary cards | Match stored data | Pass |
| F15 | Statistics charts | Genre chart and monthly chart correct | Pass |
| F16 | Backend stopped | Error message with Retry | Pass |
| F17 | Unknown URL | 404 page | Pass |
| F18 | Mobile width (360px) | No horizontal scroll, usable | Pass |

## 3. Acceptance criteria

| Criteria | Result |
|----------|--------|
| Records persist after restarting the backend | Pass |
| Invalid ratings, missing titles, invalid statuses rejected | Pass |
| Search, filters, status and statistics reflect stored records | Pass |
| Works on desktop and mobile | Pass |
| API failures and missing records show clear errors | Pass |

## 4. Known issues

None.