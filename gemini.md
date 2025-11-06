# Gemini API Integration Guide

This project will use the official Google AI Node.js SDK for API calls.

## 1. Installation

just use direct API calls

## 2. API Key Setup 

Get your API key from Google AI Studio.

Create a file named .env in your backend root folder.

Add your key to the .env file:

GEMINI_API_KEY="YOUR_API_KEY_HERE"
In your index.js (or server file), load this variable:

JavaScript

require('dotenv').config();

## 3. Core Gemini Helper Function

Create a helper function to call the API. This function is the "brains" of your backend.

Function:

// /helpers/gemini.js
const { GoogleGenerativeAI } = require("@google/generative-ai");

// Get API key from .env
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function fetchSummary(text) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" }); // Use flash for speed

    // This is the key: The prompt.
    // We explicitly ask for a JSON object for stable, parseable output.
    const prompt = `
      You are an expert summarizer. Analyze the following text extracted from a webpage.
      Your response MUST be a valid JSON object.
      Do not include the markdown "ticks" (\`\`\`) around the JSON.

      The JSON object must have two keys:
      1. "bulletSummary": A string containing a 5-point bulleted list (using \n* for new lines) of the key takeaways.
      2. "tweetSummary": A single string, a concise "tweet-style" summary (280 characters maximum).

      Here is the text to analyze:
      ---
      ${text}
      ---
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const jsonText = response.text();

    // Parse the JSON string from the model
    return JSON.parse(jsonText);

  } catch (error) {
    console.error("Error in Gemini API call:", error);
    throw new Error("Failed to generate summary from Gemini.");
  }
}

module.exports = { fetchSummary };

## 4. Usage in your Endpoint

In your Express endpoint, you'll use this helper:

// In your /api/summarize endpoint
const { fetchSummary } = require('./helpers/gemini');
const { fetchAndCleanText } = require('./helpers/scraper'); // Your new cheerio helper

// ...
try {
  const { url } = req.body;
  const text = await fetchAndCleanText(url); // Your cheerio/axios logic
  const summaryData = await fetchSummary(text); // Call Gemini

  res.json(summaryData); // summaryData is { bulletSummary: "...", tweetSummary: "..." }

} catch (error) {
  res.status(500).json({ message: error.message });
}
// ...


