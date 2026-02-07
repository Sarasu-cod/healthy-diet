
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const Diet = require('./module/schema');

const app = express();
const PORT = 3000;

// Middleware - Crucial for reading the data you send
app.use(express.json()); 
app.use(express.static('public'));

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/healthyDietDB')
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch(err => console.error('❌ Connection Error:', err));

// Page Routes
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public/index.html')));
app.get('/about', (req, res) => res.sendFile(path.join(__dirname, 'pages/about.html')));
app.get('/contact', (req, res) => res.sendFile(path.join(__dirname, 'pages/contact.html')));
app.get('/diet-data', (req, res) => res.sendFile(path.join(__dirname, 'pages/diet-data.html')));

// API Routes
// GET all data for the list
app.get('/api/nutrition', async (req, res) => {
    try {
        const data = await Diet.find().sort({ dateAdded: -1 });
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: "Fetch failed" });
    }
});

// POST new data and send a "Success" signal back
app.post('/api/add-diet', async (req, res) => {
    try {
        const newEntry = new Diet(req.body);
        await newEntry.save();
        // This JSON response triggers the 'res.ok' in your HTML script
        res.status(201).json({ message: "Updated Successfully" });
    } catch (err) {
        res.status(500).json({ error: "Save failed" });
    }
});

app.listen(PORT, () => console.log(`🚀 App running at http://localhost:${PORT}`));

