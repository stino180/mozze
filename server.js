const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Store view count in memory (in production, use a database)
let viewCount = 0;

// Load view count from file if it exists
const viewsFile = 'views.json';
try {
    if (fs.existsSync(viewsFile)) {
        const data = fs.readFileSync(viewsFile, 'utf8');
        viewCount = JSON.parse(data).views || 0;
    }
} catch (error) {
    console.log('No existing views file found, starting from 0');
}

// Save view count to file
function saveViews() {
    try {
        fs.writeFileSync(viewsFile, JSON.stringify({ views: viewCount }));
    } catch (error) {
        console.error('Error saving views:', error);
    }
}

// API Routes
app.get('/api/views', (req, res) => {
    res.json({ views: viewCount });
});

app.post('/api/views/increment', (req, res) => {
    viewCount++;
    saveViews();
    res.json({ views: viewCount });
});

// Serve the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/menu', (req, res) => {
    res.sendFile(path.join(__dirname, 'menu.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Current view count: ${viewCount}`);
});
