# PRD: 1-Day Web Summarizer

## 1. Objective
Enable users to get a quick, dual-format summary of any web page by providing a URL. This system is for users who need to digest complex information quickly.

## 2. Technology Stack
* **Frontend:** React
* **Backend:** Node.js + Express.js
* **API:** Google Gemini (via `@google/generative-ai` SDK)
* **Supporting Libraries:**
    * `axios` (Frontend/Backend HTTP)
    * `cheerio` (Backend HTML-to-text parsing)
    * `cors` (Backend middleware)
    * `dotenv` (Backend API key management)

## 3. Core User Flow
1.  **Input:** User pastes a URL into the React UI and clicks "Summarize."
2.  **Processing:**
    * React app shows a loading spinner and sends the URL to the Express backend (e.g., `POST /api/summarize`).
    * Express server receives the URL.
    * Server uses `axios` to fetch the raw HTML of the URL.
    * Server uses `cheerio` to extract all meaningful text from the HTML.
    * Server sends the extracted text to the Gemini API with a specific prompt.
    * Gemini API returns a structured JSON object.
    * Server sends the JSON object back to the React app.
3.  **Output:**
    * The loading spinner hides.
    * React UI displays the two summaries:
        1.  A 5-point bullet list.
        2.  A 280-character "tweet-style" summary.
4.  **Error:** If any step fails (invalid URL, fetch error), a user-friendly error message is displayed.

## 4. MVP Features (1-Day Scope)
* **FE-1:** A single URL input field and a "Summarize" button.
* **FE-2:** A loading indicator (spinner).
* **FE-3:** A display area for the two returned summaries.
* **FE-4:** A display area for error messages.
* **BE-1:** One API endpoint (`/api/summarize`) that accepts a URL.
* **BE-2:** Server-side logic to fetch, parse (with `cheerio`), and clean web page text.
* **BE-3:** Integration with the Gemini API.
* **BE-4:** A specific prompt engineered to return a JSON object with `bulletSummary` and `tweetSummary` keys.

## 5. Stretch Goals (Post-MVP)
* "Copy to clipboard" button for each summary.
* TR/EN language toggle (would require a modified Gemini prompt).
* Caching results for popular URLs.