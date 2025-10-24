require('dotenv').config(); 
const express = require('express');
const cors = require('cors');
const contactRoutes = require('./src/routes/contactRoutes');

const app = express();
const PORT = 3000; // API will run on http://localhost:3000

// --- MIDDLEWARE SETUP ---
// 1. CORS: Allows requests from the frontend running on a different port/origin.
app.use(cors());
// 2. JSON Body Parser: Allows Express to read JSON data sent in POST/PUT requests.
app.use(express.json());

// --- ROUTE HANDLER ---
// All contact routes from contactRoutes.js will be prefixed with /api/contacts
app.use('/api/contacts', contactRoutes);

// Simple root route to verify the server is running
app.get('/', (req, res) => {
    res.send('Contact Management API is running! Access routes at /api/contacts');
});

// --- START SERVER ---
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Use 'npm start' to run in the terminal.`);
});