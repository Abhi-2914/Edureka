const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// Simple echo chatbot endpoint - extend to integrate with real NLP / IVR systems
app.post('/chat', (req, res) => {
  const { message } = req.body || {};
  const reply = {
    reply: `Echo: ${message || 'Hello from chatbot'}`
  };
  res.json(reply);
});

const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`Chatbot service listening on http://localhost:${port}`);
});
