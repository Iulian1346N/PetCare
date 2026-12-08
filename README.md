# PetCare
A web application for managing pet care routines, veterinary schedules, and daily tasks.

## Data model
| Field | Type | Notes |
| :--- | :--- | :--- |
| <name> | text | required, max 100 chars |
| <done flag> | boolean | toggled from the list, default false |
| <fixed tag> | fixed values | Veterinar, Alimentatie, Igiena |
| <category> | relation | Medical, General, Grooming |
| <user> | relation | the owner of the item (from week 11) |

Sample data used across all stages:
1. Vaccinare antirabică, active, Veterinar
2. Cumpărare hrană , done, Alimentatie
3. Spălare și tuns blană, active, Igiena


## AI usage
Tool: Gemini
Details per stage: 
Stage 1:Assistance with building and structuring the HTML5 page, and designing CSS layouts (Grid/Flexbox) with a responsive dark theme. See `ai-log/etapa-01.md`.
Stage 2:Assistance with writing immutable JavaScript array methods (`map`, `filter`, `reduce`, `find`) and organizing project documentation. See `ai-log/etapa-02.md`.
Stage 3: Troubleshooting execution policy errors in PowerShell and resolving Vite/React module import issues (`export default`). See `ai-log/etapa-03.md`.
tage 4: Implementing modular React components (TaskList and TaskCard), passing data via props, rendering lists with map and unique key attributes, and handling conditional rendering for empty lists. See `ai-log/etapa-04.md`.
## Stage 5: local state and events
No AI tools were used in this stage. See `ai-log/etapa-05.md`.
## Stage 6:  data from a mock API
Integrating mock API data via fetch and useEffect, handling loading and error states, and configuring json-server. See `ai-log/etapa-06.md`.
## Stage 7: form and validation
No AI tools were used in this stage. See `ai-log/etapa-07.md`.
## Stage 8: routing and detail page
Configuring React Router navigation, structuring detail and 404 routes, scoping styles with CSS Modules, and syncing theme switching across pages. See `ai-log/etapa-08.md`.
## Stage 9: own backend
Migrating from json-server to an Express REST API, implementing server-side validation, error handling, and CORS. AI tools were used to debug JSX/CSS syntax issues, troubleshoot parser errors, and resolve layout and logic bugs. See `ai-log/etapa-09.md`.


## Status
[x] Stage 1: static mockup
[x] Stage 2: data logic in JavaScript
[x] Stage 3: Vite and React project
[x] Stage 4: components rendered from data
[x] Stage 5: local state and events
[x] Stage 6: loading data from a mock API
[x] Stage 7: form and validation
[x] Stage 8: routing and detail page
[x] Stage 9: own backend with Express
[ ] Stage 10: MariaDB and full CRUD

## Stage 1: static mockup
A web application for pet care management (PetCare) — a semantic static interface built with HTML5 and CSS3 (Grid, Flexbox, responsive design, and dark theme).

## Stage 2: data logic in JavaScript
Plain JavaScript, no DOM. `animale.js` holds the array and the functions that read and change it. Results are printed in the browser console (F12).

## Stage 3: Vite and React project
The app now lives in `frontend/`, built with Vite. The data from stage 2 moved into the main component; the list is still printed raw.

### Stage 4: components rendered from data
The list is rendered from the data, through two components:- `TaskList` receives the whole array and renders one card per item- `TaskCard` receives a single item through props and displays it

## Stage 5: local state and events
The list lives in React state. Checking and deleting work from the page,and the counters in the header follow automatically. A button in the header switches between light and dark mode. Changes are lost on refresh, which is what stage 6 and stage 10 fix.

## Stage 6: data from a mock API
The list is served by json-server from `db.json`. The app fetches it on load and shows a loading state and an error state.

## Stage 7: form and validation
Tasks can be added from the page. The form is controlled and validated, and every change (add, toggle, delete) goes to the API before it shows up in the list.

## Stage 8: routing and detail page
Three pages behind React Router: the list, a detail page at `/tasks/:id`, and an about page, plus a 404 page. Component styles moved to CSS Modules.

## Stage 9: own backend
json-server is gone. The API is an Express server in `backend/`, with REST
routes, server side validation and CORS. Data is still kept in memory and
resets on restart.

## How to run
cd backend && npm install =& npm run dev    # terminal 1, port 3001
cd frontend && npm install =& npm run dev   # terminal 2, port 5173

## Verification table

## Stage 1: Static Mockup

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S1-R1 | README: description, fields, sample data, how to run | https://github.com/Iulian1346N/PetCare/blob/main/README.md | read |
| S1-R2 | AI usage section | No AI tools were used in this stage | read |
| S1-R3 | AI log for stage 1 | https://github.com/Iulian1346N/PetCare/blob/main/ai_log/etapa-01.md | read |
| S1-R4 | header, form (text + select), 3 cards with own data | https://github.com/Iulian1346N/PetCare/blob/370b26ec79a9cd551869debfd8466dd078370597/index.html#L1-L60 | open the page |
| S1-R5 | finished card looks different | https://github.com/Iulian1346N/PetCare/blob/370b26ec79a9cd551869debfd8466dd078370597/style.css#L147-L150 | look at the card |
| S1-R6 | 2 columns on desktop, 1 under 700px | https://github.com/Iulian1346N/PetCare/blob/370b26ec79a9cd551869debfd8466dd078370597/style.css#L172-L176 | resize < 700px |
| S1-R7 | visible focus, readable dark theme |https://github.com/Iulian1346N/PetCare/blob/b092834584e7c10e942642a6b19132bd119e2d8c/style.css#L166-L190 | Tab; dark mode |
| S1-R8 | commit "Stage 1" pushed | https://github.com/Iulian1346N/PetCare/commit/f769bc09921d0d42d13699a5cddc90e03eb94c64 | commit history |
- Stage 2: data logic in JavaScript


### Stage 2: Data Logic in JavaScript
| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S2-R1 | JS file linked, logs on page load | https://github.com/Iulian1346N/PetCare/blob/d985629e2acbffa1b4e274625cfe9dea95fe7ee9/index.html#L65 | open page, F12 |
| S2-R2 | 3+ items with id, name, state, tag | https://github.com/Iulian1346N/PetCare/blob/d985629e2acbffa1b4e274625cfe9dea95fe7ee9/pet.js#L1-L7 | read |
| S2-R3 | list, count, search, add, toggle, delete | https://github.com/Iulian1346N/PetCare/blob/d985629e2acbffa1b4e274625cfe9dea95fe7ee9/pet.js#L9-L54 | console output |
| S2-R4 | add rejects empty name and invalid tag | https://github.com/Iulian1346N/PetCare/blob/d985629e2acbffa1b4e274625cfe9dea95fe7ee9/pet.js#L28-L36 | last 2 console lines |
| S2-R5 | original array unchanged after add | https://github.com/Iulian1346N/PetCare/blob/d985629e2acbffa1b4e274625cfe9dea95fe7ee9/pet.js#L37-L45 | console line |
| S2-R6 | README Stage 2 section + AI log | https://github.com/Iulian1346N/PetCare/commit/d985629e2acbffa1b4e274625cfe9dea95fe7ee9| read |
| S2-R7 | commit "Stage 2" pushed | https://github.com/Iulian1346N/PetCare/commit/ba30c6322a2473de11fe28e3c6bbaa7c66281421| commit history |

## Stage 3: Vite and React project
| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| **S3-R1** | npm run dev starts without errors | https://github.com/Iulian1346N/PetCare/blob/5fd49184928a037c6c4ac4d617bb70335dd5675b/frontend/package.json | `npm install, npm run dev` |
| **S3-R2** | app name and counter computed from data | https://github.com/Iulian1346N/PetCare/blob/5fd49184928a037c6c4ac4d617bb70335dd5675b/frontend/src/App.jsx#L7-L17 | `edit data, save` |
| **S3-R3** | data from README, not from the example | https://github.com/Iulian1346N/PetCare/blob/5fd49184928a037c6c4ac4d617bb70335dd5675b/frontend/src/App.jsx#L1-L6 | `compare with README` |
| **S3-R4** | stage 1 styles reused | https://github.com/Iulian1346N/PetCare/blob/5fd49184928a037c6c4ac4d617bb70335dd5675b/frontend/src/App.css | `look at the page` |
| **S3-R5** | node_modules ignored, build passes | https://github.com/Iulian1346N/PetCare/blob/5fd49184928a037c6c4ac4d617bb70335dd5675b/frontend/.gitignore | `npm run build` |
| **S3-R6** | README Stage 3 section + AI log | https://github.com/Iulian1346N/PetCare/blob/5fd49184928a037c6c4ac4d617bb70335dd5675b/ai_log/etapa-03.md, https://github.com/Iulian1346N/PetCare/blob/5fd49184928a037c6c4ac4d617bb70335dd5675b/README.md | `read` |
| **S3-R7** | commit "Stage 3" pushed | https://github.com/Iulian1346N/PetCare/commit/5fd49184928a037c6c4ac4d617bb70335dd5675b| `commit history` |


### Stage 4: components rendered from data
| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S4-R1 | 2+ components in src/components/ | https://github.com/Iulian1346N/PetCare/tree/b95f7ef0f79b5b8e716fe23d29aea20cbd419a65/frontend/src/components | open folder |
| S4-R2 | card receives data through props | https://github.com/Iulian1346N/PetCare/blob/b95f7ef0f79b5b8e716fe23d29aea20cbd419a65/frontend/src/components/PetsCard.jsx#L1-L12 | read |
| S4-R3 | map + key={id}, no console warnings | https://github.com/Iulian1346N/PetCare/blob/b95f7ef0f79b5b8e716fe23d29aea20cbd419a65/frontend/src/components/PetsList.jsx#L1-L15 | F12, Console |
| S4-R4 | message for empty list | https://github.com/Iulian1346N/PetCare/blob/324671dff53ed62c00341811688c18e54d2a3c52/frontend/src/components/PetsList.jsx#L2-L5| set array to `[]` |
| S4-R5 | state changes the card look | https://github.com/Iulian1346N/PetCare/blob/324671dff53ed62c00341811688c18e54d2a3c52/frontend/src/components/PetsCard.jsx#L4-L11 | toggle a done flag |
| S4-R6 | README Stage 4 section + AI log | https://github.com/Iulian1346N/PetCare/blob/324671dff53ed62c00341811688c18e54d2a3c52/README.md, https://github.com/Iulian1346N/PetCare/blob/324671dff53ed62c00341811688c18e54d2a3c52/ai_log/etapa-04.md| read |
| S4-R7 | commit "Stage 4" pushed | https://github.com/Iulian1346N/PetCare/commit/b95f7ef0f79b5b8e716fe23d29aea20cbd419a65 | commit history |

### Stage 5: local state and events
| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S5-R1 | list kept in useState, in App | https://github.com/Iulian1346N/PetCare/blob/e7db187dc993d21b3e7db1ca9dbd224e212a5779/frontend/src/App.jsx#L1-L9 | read |
| S5-R2 | toggling changes state and card look | https://github.com/Iulian1346N/PetCare/blob/e7db187dc993d21b3e7db1ca9dbd224e212a5779/frontend/src/App.jsx#L19-L24, https://github.com/Iulian1346N/PetCare/blob/e7db187dc993d21b3e7db1ca9dbd224e212a5779/frontend/src/components/PetsCard.jsx#L5-L11 | click a checkbox |
| S5-R3 | delete removes the item | https://github.com/Iulian1346N/PetCare/blob/e7db187dc993d21b3e7db1ca9dbd224e212a5779/frontend/src/App.jsx#L25-L28, https://github.com/Iulian1346N/PetCare/blob/e7db187dc993d21b3e7db1ca9dbd224e212a5779/frontend/src/components/PetsCard.jsx#L19-L25 | click Delete |
| S5-R4 | header counter derived, not in state | https://github.com/Iulian1346N/PetCare/blob/e7db187dc993d21b3e7db1ca9dbd224e212a5779/frontend/src/App.jsx#L35-L36 | toggle, watch header |
| S5-R5 | immutable updates (no push, splice, assignment) | https://github.com/Iulian1346N/PetCare/blob/e7db187dc993d21b3e7db1ca9dbd224e212a5779/frontend/src/App.jsx#L19-L28 | read |
| S5-R6 | light / dark toggle: state + data-theme on html |https://github.com/Iulian1346N/PetCare/blob/e7db187dc993d21b3e7db1ca9dbd224e212a5779/frontend/src/App.jsx#L29-L34, https://github.com/Iulian1346N/PetCare/blob/e7db187dc993d21b3e7db1ca9dbd224e212a5779/frontend/src/App.css#L5-L30 | click the button, both system themes |
| S5-R7 | no console warnings; README + AI log |https://github.com/Iulian1346N/PetCare/blob/e7db187dc993d21b3e7db1ca9dbd224e212a5779/README.md, https://github.com/Iulian1346N/PetCare/blob/e7db187dc993d21b3e7db1ca9dbd224e212a5779/ai_log/etapa-05.md | F12, Console |
| S5-R8 | commit "Stage 5" pushed | https://github.com/Iulian1346N/PetCare/commit/e7db187dc993d21b3e7db1ca9dbd224e212a5779 | commit history |


## Stage 6: loading data from a mock API

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| **S6-R1** | `npm run api` starts, route shows JSON | https://github.com/Iulian1346N/PetCare/blob/e6fc6a741c0552445244fa822c1376468c6ae4ba/frontend/package.json#L11, https://github.com/Iulian1346N/PetCare/blob/e6fc6a741c0552445244fa822c1376468c6ae4ba/frontend/db.json#L1-L9 | open `localhost:3001/animale` |
| **S6-R2** | data no longer in React code | https://github.com/Iulian1346N/PetCare/blob/e6fc6a741c0552445244fa822c1376468c6ae4ba/frontend/src/App.jsx#L10 | read |
| **S6-R3** | loading message while waiting | https://github.com/Iulian1346N/PetCare/blob/e6fc6a741c0552445244fa822c1376468c6ae4ba/frontend/src/App.jsx#L101 | `--delay 4000` |
| **S6-R4** | error message when API is down | https://github.com/Iulian1346N/PetCare/blob/e6fc6a741c0552445244fa822c1376468c6ae4ba/frontend/src/App.jsx#L103-L107 | stop `npm run api`, refresh |
| **S6-R5** | fetch only in `api.js`, URL from env | https://github.com/Iulian1346N/PetCare/blob/e6fc6a741c0552445244fa822c1376468c6ae4ba/frontend/src/api.js#L1-L9, https://github.com/Iulian1346N/PetCare/blob/e6fc6a741c0552445244fa822c1376468c6ae4ba/frontend/.env.example#L1-L2 | search for `fetch`|
| **S6-R6** | README Stage 6 section + AI log | https://github.com/Iulian1346N/PetCare/blob/e6fc6a741c0552445244fa822c1376468c6ae4ba/README.md, https://github.com/Iulian1346N/PetCare/blob/e6fc6a741c0552445244fa822c1376468c6ae4ba/ai_log/etapa-06.md| read |
| **S6-R7** | commit "Stage 6" pushed | https://github.com/Iulian1346N/PetCare/commit/e6fc6a741c0552445244fa822c1376468c6ae4ba | commit history |

## Stage 7: form and validation
| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S7-R1 | controlled form: value + onChange on every field | https://github.com/Iulian1346N/PetCare/blob/8834ab44670a87f2e4d5071b85a037ad41d9389e/frontend/src/components/PetsForm.jsx#L49-L57 | read |
| S7-R2 | empty title shows an error, nothing is sent | https://github.com/Iulian1346N/PetCare/blob/8834ab44670a87f2e4d5071b85a037ad41d9389e/frontend/src/components/PetsForm.jsx#L20 | submit empty, watch Network |
| S7-R3 | added item shows in the list and survives refresh |https://github.com/Iulian1346N/PetCare/blob/8834ab44670a87f2e4d5071b85a037ad41d9389e/frontend/src/App.jsx#L38-L41, https://github.com/Iulian1346N/PetCare/blob/8834ab44670a87f2e4d5071b85a037ad41d9389e/frontend/src/api.js#L25-L30 | add, refresh |
| S7-R4 | toggle and delete survive refresh | https://github.com/Iulian1346N/PetCare/blob/8834ab44670a87f2e4d5071b85a037ad41d9389e/frontend/src/App.jsx#L43-L60 | toggle/delete, refresh |
| S7-R5 | button disabled while sending, form cleared only on success | https://github.com/Iulian1346N/PetCare/blob/8834ab44670a87f2e4d5071b85a037ad41d9389e/frontend/src/components/PetsForm.jsx#L45-L58 | -delay 3000; stop API and submit |
| S7-R6 | tw.json and the data-testid attributes from table 7.3 | https://github.com/Iulian1346N/PetCare/blob/86afe45e34dfc2b06566618e3b6c30ba681e4508/tw.json, https://github.com/Iulian1346N/PetCare/blob/86afe45e34dfc2b06566618e3b6c30ba681e4508/frontend/src/components/PetsCard.jsx#L12-L33 | querySelectorAll in the console|
| S7-R7 | README Stage 7 section + AI log | https://github.com/Iulian1346N/PetCare/blob/86afe45e34dfc2b06566618e3b6c30ba681e4508/README.md, https://github.com/Iulian1346N/PetCare/blob/c50c9e2cacec64679f4d54e2e3c7fc6969fe6b0d/ai_log/etapa-07.md | read |
| S7-R8 | commit “Stage 7” pushed | https://github.com/Iulian1346N/PetCare/commit/8834ab44670a87f2e4d5071b85a037ad41d9389e | commit history |


## Stage 8: routing and detail page
| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S8-R1 | header navigation changes page without reload | https://github.com/Iulian1346N/PetCare/blob/8cf396636a5343677fd39b0d8d42baefc937e803/frontend/src/App.jsx, https://github.com/Iulian1346N/PetCare/blob/8cf396636a5343677fd39b0d8d42baefc937e803/frontend/src/components/Layout.jsx#L13-L24| click links, watch Network |
| S8-R2 | click on an item opens its detail page | https://github.com/Iulian1346N/PetCare/blob/8cf396636a5343677fd39b0d8d42baefc937e803/frontend/src/components/PetsCard.jsx#L33-L39, https://github.com/Iulian1346N/PetCare/blob/8cf396636a5343677fd39b0d8d42baefc937e803/frontend/src/pages/AnimalDetaliuPage.jsx | click a title |
| S8-R3 | refresh on the detail URL works; missing id shows an error | https://github.com/Iulian1346N/PetCare/blob/8cf396636a5343677fd39b0d8d42baefc937e803/frontend/src/pages/AnimalDetaliuPage.jsx#L8-L42 | refresh /tasks/1, open /tasks/999 |
| S8-R4 | unknown URL shows the app 404 page | https://github.com/Iulian1346N/PetCare/blob/8cf396636a5343677fd39b0d8d42baefc937e803/frontend/src/App.jsx#L16, https://github.com/Iulian1346N/PetCare/blob/8cf396636a5343677fd39b0d8d42baefc937e803/frontend/src/pages/NotFoundPage.jsx | open /ceva |
| S8-R5 | each component has its .module.css; index.css only shared styles | https://github.com/Iulian1346N/PetCare/tree/8cf396636a5343677fd39b0d8d42baefc937e803/frontend/src/components, https://github.com/Iulian1346N/PetCare/tree/8cf396636a5343677fd39b0d8d42baefc937e803/frontend/src/pages, https://github.com/Iulian1346N/PetCare/blob/8cf396636a5343677fd39b0d8d42baefc937e803/frontend/src/index.css | read |
| S8-R6 | data-testid attributes from tables 7.3 and 8.2; detail route /\<resource\>/:id | https://github.com/Iulian1346N/PetCare/blob/8cf396636a5343677fd39b0d8d42baefc937e803/frontend/src/components/Layout.jsx, https://github.com/Iulian1346N/PetCare/blob/8cf396636a5343677fd39b0d8d42baefc937e803/frontend/src/components/PetsCard.jsx, https://github.com/Iulian1346N/PetCare/blob/8cf396636a5343677fd39b0d8d42baefc937e803/frontend/src/components/PetsCard.jsx, https://github.com/Iulian1346N/PetCare/blob/8cf396636a5343677fd39b0d8d42baefc937e803/frontend/src/pages/NotFoundPage.jsx | querySelector in the console |
| S8-R7 | README Stage 8 section + AI log | https://github.com/Iulian1346N/PetCare/blob/8cf396636a5343677fd39b0d8d42baefc937e803/README.md, https://github.com/Iulian1346N/PetCare/blob/8cf396636a5343677fd39b0d8d42baefc937e803/ai_log/etapa-08.md | read |
| S8-R8 | commit “Stage 8” pushed | https://github.com/Iulian1346N/PetCare/commit/8cf396636a5343677fd39b0d8d42baefc937e803 | commit history |


## Stage 9: own backend
| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S9-R1 | npm run dev in backend/ starts the API on 3001 | https://github.com/Iulian1346N/PetCare/blob/72c37a3dd730d9715b8c63f7d4c36f1f54b9176d/backend/package.json, https://github.com/Iulian1346N/PetCare/blob/72c37a3dd730d9715b8c63f7d4c36f1f54b9176d/backend/src/server.js | run it, open /health |
| S9-R2 | all five routes answer with the right codes | https://github.com/Iulian1346N/PetCare/blob/72c37a3dd730d9715b8c63f7d4c36f1f54b9176d/backend/src/routes/animale.js#L50-L92 | curl commands from README |
| S9-R3 | invalid data returns 400 with a clear message | https://github.com/Iulian1346N/PetCare/blob/72c37a3dd730d9715b8c63f7d4c36f1f54b9176d/backend/src/validation.js#L8-L99 | POST with empty title |
| S9-R4 | React app works with json-server removed | https://github.com/Iulian1346N/PetCare/blob/72c37a3dd730d9715b8c63f7d4c36f1f54b9176d/frontend/package.json,https://github.com/Iulian1346N/PetCare/blob/72c37a3dd730d9715b8c63f7d4c36f1f54b9176d/frontend/src/api.js#L1-L16  | stop everything but backend |
| S9-R5 | no CORS errors in the browser console | https://github.com/Iulian1346N/PetCare/blob/72c37a3dd730d9715b8c63f7d4c36f1f54b9176d/backend/src/app.js#L7 | open console |
| S9-R6 | README Stage 9 section + AI log | https://github.com/Iulian1346N/PetCare/blob/72c37a3dd730d9715b8c63f7d4c36f1f54b9176d/README.md, https://github.com/Iulian1346N/PetCare/blob/72c37a3dd730d9715b8c63f7d4c36f1f54b9176d/ai_log/etapa-09.md  | read |
| S9-R7 | commit “Stage 9” pushed | https://github.com/Iulian1346N/PetCare/commit/72c37a3dd730d9715b8c63f7d4c36f1f54b9176d | commit history |