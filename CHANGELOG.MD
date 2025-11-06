# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [Unreleased]

## [0.1.0] - 2025-11-06
### Added
- **Initial Project:** MVP of the Web Summarizer.
- **Frontend:** React UI with URL input, loading spinner, and summary display.
- **Backend:** Express server with `/api/summarize` endpoint.
- **Core Logic:** Server-side URL fetching (`axios`), HTML parsing (`cheerio`), and summarization via Google Gemini API (`@google/generative-ai`).
- **Features:** Returns both a 5-point bullet summary and a 280-character "tweet-style" summary.