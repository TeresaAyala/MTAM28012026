const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/authroutes.js');
const productRoutes = require('./routes/productroutes.js');

console.log("authRoutes:", typeof authRoutes);
console.log("productRoutes:", typeof productRoutes);

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);

module.exports = app;
