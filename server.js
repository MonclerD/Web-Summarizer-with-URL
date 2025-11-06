require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { fetchAndCleanText } = require('./helpers/scraper');
const { fetchSummary } = require('./helpers/gemini');

const app = express();
const port = process.env.PORT || 5000;

const activeRequests = new Map();

app.use(cors());
app.use(express.json());

app.get('/api/test', (req, res) => {
  res.send('Hello World');
});

app.post('/api/summarize', async (req, res) => {
  const { url, language, requestId } = req.body;
  const controller = new AbortController();
  if(requestId) {
    activeRequests.set(requestId, controller);
  }

  try {
    if (!url) {
      return res.status(400).json({ message: 'URL is required' });
    }
    if (!language) {
      return res.status(400).json({ message: 'Language is required' });
    }

    const text = await fetchAndCleanText(url);
    const summaryData = await fetchSummary(text, language, controller.signal);

    res.json(summaryData);
  } catch (error) {
    if (error.name !== 'CanceledError') {
      let errorMessage = 'Something went wrong. Please try again.';
      if (error.message.includes('Failed to fetch or parse URL')) {
        errorMessage = 'Could not access or parse the provided URL. Please check the URL and try again.';
      } else if (error.message.includes('Failed to generate summary from Gemini')) {
        errorMessage = 'Failed to generate summary. Please try again later.';
      }
      res.status(500).json({ message: errorMessage });
    }
  } finally {
    if(requestId) {
      activeRequests.delete(requestId);
    }
  }
});

app.post('/api/cancel', (req, res) => {
  const { requestId } = req.body;
  const controller = activeRequests.get(requestId);
  if (controller) {
    controller.abort();
    res.status(200).send('Request cancelled');
  } else {
    res.status(404).send('Request not found');
  }
});

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
