const axios = require('axios');

async function fetchSummary(text, language, signal) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    const url = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const prompt = `
      You are an expert summarizer. Analyze the following text extracted from a webpage and provide a summary in ${language}.
      Your response MUST be a valid JSON object and nothing else.
      The JSON object must have two keys: "bulletSummary" and "tweetSummary".
      The value for "bulletSummary" must be a string containing a 5-point bulleted list of the key takeaways, written entirely in ${language}. Use the asterisk (*) character for bullet points.
      The value for "tweetSummary" must be a single string, a concise "tweet-style" summary (280 characters maximum), written entirely in ${language}.
      Ensure that any special characters, especially newlines, inside the strings are properly escaped (e.g., use \\n for newlines).
      Do not include markdown ticks (\`\`\`) around the JSON.
      The entire response should be a single, raw JSON object.

      Here is the text to analyze:
      ---
      ${text}
      ---
    `;

    const requestBody = {
      contents: [
        {
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
    };

    const response = await axios.post(url, requestBody, {
      headers: {
        'Content-Type': 'application/json',
      },
      signal,
    });

    let jsonText = response.data.candidates[0].content.parts[0].text;

    // Extract JSON object from the response text
    const match = jsonText.match(/\{.*\}/s);
    if (match) {
      jsonText = match[0];
    }

    return JSON.parse(jsonText);

  } catch (error) {
    if (axios.isCancel(error) || (error && error.name === 'CanceledError') || (error && error.code === 'ERR_CANCELED')) {
      throw error; // Re-throw the cancellation error
    } else if (error.response && error.response.data && error.response.data.error) {
      console.error("Error in Gemini API call:", error.response.data.error);
    } else {
      console.error("Error in Gemini API call:", error);
    }
    throw new Error("Failed to generate summary from Gemini.");
  }
}

module.exports = { fetchSummary };
