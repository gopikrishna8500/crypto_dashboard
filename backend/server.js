const express = require('express');
const cors = require('cors');
const bodyparser=require('body.parser');
const cryptoRoutes = require('./routes/cryptoRoutes');
const employeeRoutes=require('./routes/employeeRoutes');

const app = express();
app.use(cors());
app.use(bodyparser.json());

app.use('/api/crypto', cryptoRoutes);
app.use('/api/employees',employeeRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));

