// app.js
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

// Import Routes
import customersroutes from './routes/customersroutes.js';
import produkroutes from './routes/produkroutes.js';
import categoriesroutes from './routes/categoriesroutes.js';
import ordersroutes from './routes/ordersroutes.js';
import userroutes from './routes/userroutes.js';
import tabelroutes from './routes/tabelroutes.js';

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/customers", customersroutes);
app.use("/products", produkroutes);
app.use("/categories", categoriesroutes);
app.use("/orders", ordersroutes);
app.use('/user', userroutes);
app.use("/tabel", tabelroutes);

// Root route
app.get('/', (req, res) => {
    res.send('Selamat Datang di GlanZCare');
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
