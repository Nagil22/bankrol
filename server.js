const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files
app.use(express.static(__dirname));

// Contact form API endpoint
app.post('/api/contact', (req, res) => {
    // In a real app, you would:
    // 1. Save to database
    // 2. Send email
    // 3. Validate data
    res.json({
        success: true,
        message: 'Message received successfully!'
    });
});

// Serve index.html for all routes
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Bankrol Group website running on port ${PORT}`);
});