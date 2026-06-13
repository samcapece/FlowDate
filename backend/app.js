// Minimal Express server for FlowDate.
//
// FlowDate stores all task and journal data client-side in the browser's
// localStorage, so the backend's job is simply to serve the built React
// frontend (and provide a health-check endpoint). Build the frontend first
// with `npm run build` inside the /frontend directory.

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const distPath = path.join(__dirname, '..', 'frontend', 'dist');

// Serve the compiled frontend assets.
app.use(express.static(distPath));

// Simple health check.
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'flowdate' });
});

// Send all other routes to the SPA so client-side routing works on refresh.
app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`FlowDate server running at http://localhost:${PORT}`);
});
