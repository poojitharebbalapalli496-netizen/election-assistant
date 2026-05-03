const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send(`
    <h2>Election Assistant Running</h2>
    <p>Try POST /ask using any tool</p>
  `);
});

app.post('/ask', (req, res) => {
  const msg = req.body.question.toLowerCase();

  let reply = "I can help with registration, voting, and timelines.";

  if (msg.includes("register")) {
    reply = "Register: Visit NVSP → Fill Form 6 → Upload documents.";
  } else if (msg.includes("vote")) {
    reply = "Voting: Go to booth → Show ID → Vote using EVM.";
  } else if (msg.includes("timeline")) {
    reply = "Timeline: Registration → Voting day → Results.";
  }

  res.json({ answer: reply });
});

app.listen(8080, () => console.log("Running on 8080"));