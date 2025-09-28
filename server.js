const express = require('express');
const app = express();  
const port = process.env.PORT || 7000;

app.use(express.json());        

app.get('/api/user', (req, res) => {
  res.json({ name: "Ramji from server 1"});
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});