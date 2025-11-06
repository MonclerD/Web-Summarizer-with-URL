# 1-Day (8-Hour) Project Roadmap

## Phase 1: Setup & "Hello World" (Hours 0-2)
* [ ] Initialize Git repository.
* [ ] Set up backend: `npm init`, install `express`, `axios`, `cheerio`, `cors`, `dotenv`, `@google/generative-ai`.
* [ ] Set up frontend: `npx create-react-app client`, install `axios`.
* [ ] **Milestone:** Create a `/api/test` endpoint in Express and have the React app fetch and display its "Hello World" message on load. (This validates the `cors` and basic setup).

## Phase 2: Backend Core Logic (Hours 2-5)
* [ ] Create `.env` file and load `GEMINI_API_KEY` using `dotenv`.
* [ ] Create the `POST /api/summarize` endpoint structure.
* [ ] **Task 1: Fetching:** Implement `axios` logic to fetch a hardcoded URL (e.g., a Wikipedia page).
* [ ] **Task 2: Parsing:** Implement `cheerio` to load the fetched HTML and extract text from `<p>`, `<h1>`, `<h2>`, etc.
* [ ] **Task 3: Gemini:** Write the `callGemini` helper function (see `gemini.md`).
* [ ] **Milestone:** Connect all three tasks. Test the endpoint using Postman or Insomnia. Ensure you can send a URL and get back the two summary formats from Gemini.

## Phase 3: Frontend UI & Connection (Hours 5-7)
* [ ] Build the React UI: `Summarizer.js` component.
* [ ] Add state for `url`, `bulletSummary`, `tweetSummary`, `isLoading`, and `error`.
* [ ] Write the `handleSubmit` function that calls the `/api/summarize` backend endpoint with `axios`.
* [ ] Implement conditional rendering:
    * Show loading spinner if `isLoading` is true.
    * Show error message if `error` is set.
    * Show summaries if they are present.
* [ ] **Milestone:** The full loop works. You can paste a URL in the UI, click summarize, see a spinner, and then see the two summaries.

## Phase 4: Polish & Debug (Hour 7-8)
* [ ] Add simple, clean styling (CSS).
* [ ] Test edge cases:
    * Invalid URL (e.g., "not-a-url").
    * 404 URL (e.g., `google.com/nonexistentpage`).
    * URL that blocks scraping (e.g., some social media sites).
* [ ] Make error messages user-friendly.
* [ ] **Milestone:** Project is "done" and usable.