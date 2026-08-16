const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api', routes);

app.get('/', (req, res) => res.send('Love starter API'));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
