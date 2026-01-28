const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// IMPORTA PRIMERO
const authRoutes = require('./routes/authroutes.js');
const productRoutes = require('./routes/productroutes.js');

// USA DESPUÉS
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);

module.exports = app;
