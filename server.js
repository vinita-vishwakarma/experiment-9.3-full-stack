const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.get('/api/health', (req, res) => {
  res.json({status: 'ok', instance: process.env.HOSTNAME || 'unknown'});
});
app.get('/', (req, res) => res.send('Hello from Backend!'));
const port = process.env.PORT || 3000;
app.listen(port, () => console.log('Backend listening on', port));
