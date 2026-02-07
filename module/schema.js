const mongoose = require('mongoose');

// This schema mirrors the data being sent from your diet-data.html form
const dietSchema = new mongoose.Schema({
    foodName: { 
        type: String, 
        required: true 
    },
    calories: { 
        type: Number, 
        required: true 
    },
    category: { 
        type: String, 
        required: true 
    },
    dateAdded: { 
        type: Date, 
        default: Date.now 
    }
});

// We export this so app.js can use it to create 'Diet' documents
module.exports = mongoose.model('Diet', dietSchema);

