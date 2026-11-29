const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000; // Render sets PORT for you

// Serves index.html and the videos. Video seeking works because range requests are supported.
app.use(express.static(path.join(__dirname, 'public'), { extensions: ['html'] }));

// Any other URL opens the main page
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`GTA 6 Online site running on port ${PORT}`);
});
