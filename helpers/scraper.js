const axios = require('axios');
const cheerio = require('cheerio');

async function fetchAndCleanText(url) {
  try {
    const { data } = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36'
      }
    });
    const $ = cheerio.load(data);

    // Remove script and style tags
    $('script, style').remove();

    // Extract text from common text-containing elements
    let text = '';
    $('p, h1, h2, h3, h4, h5, h6, article, section').each((i, elem) => {
      text += $(elem).text() + '\n';
    });

    return text.trim();
  } catch (error) {
    console.error("Error fetching or parsing URL:", error);
    throw new Error("Failed to fetch or parse URL.");
  }
}

module.exports = { fetchAndCleanText };
