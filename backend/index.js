const express = require('express');
const cors = require('cors');
const bfhlRoutes = require('./routes/bfhl');

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/bfhl', bfhlRoutes);

app.listen(port, () => {
  console.log(`Backend server running on http://localhost:${port}`);
});

// Export the app for Vercel serverless deployment
module.exports = app;
