const express = require('express');
const path = require('path');
const fs = require('fs');
const serverless = require('serverless-http');

const app = express();
const PORT = process.env.PORT || 3005;

// Adjust path for Netlify Functions (Lambda) vs Local
// In Netlify, files are often bundled. For this demo, we might need to read a static path or handle it gracefully.
// We will try to resolve data.json relative to the current script.
const DATA_FILE = path.join(__dirname, 'data.json');

// Middleware
app.use(express.json());
// Serve static files from 'public' directory
// Note: In Netlify, static files are served by the CDN, but for the express app to find them if needed:
app.use(express.static(path.join(__dirname, 'public')));

// Helper to read data
function readData() {
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error("Error reading data.json:", err);
        // Fallback data if file read fails (common in serverless if not bundled correctly)
        return { 
            models: [
                {
                    "_id": "1",
                    "name": "Aria",
                    "bio": "Digital Supermodel & Fashion Icon",
                    "category": "Fashion",
                    "stats": {"followers": "2.5M", "engagement": "5.8%"},
                    "imageUrl": "https://images.unsplash.com/photo-1616776008703-24c5856f9c83?q=80&w=1000&auto=format&fit=crop"
                },
                {
                    "_id": "2",
                    "name": "Kael",
                    "bio": "Virtual Musician & Gamer",
                    "category": "Music",
                    "stats": {"followers": "1.8M", "engagement": "7.2%"},
                    "imageUrl": "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1000&auto=format&fit=crop"
                },
                {
                    "_id": "3",
                    "name": "Nova",
                    "bio": "Tech Enthusiast & Futurist",
                    "category": "Tech",
                    "stats": {"followers": "900K", "engagement": "4.5%"},
                    "imageUrl": "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1000&auto=format&fit=crop"
                }
            ], 
            leads: [] 
        };
    }
}

// Helper to write data
function writeData(data) {
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 4));
    } catch (err) {
        console.error("Error writing data.json (expected in read-only serverless env):", err);
    }
}

// API Routes
const router = express.Router();

router.get('/models', (req, res) => {
    const data = readData();
    res.json(data.models);
});

router.post('/models', (req, res) => {
    const data = readData();
    const newModel = { ...req.body, _id: Date.now().toString() };
    data.models.push(newModel);
    writeData(data);
    res.status(201).json(newModel);
});

router.post('/leads', (req, res) => {
    const data = readData();
    const newLead = { ...req.body, date: new Date(), _id: Date.now().toString() };
    data.leads.push(newLead);
    writeData(data);
    res.status(201).json(newLead);
});

router.get('/leads', (req, res) => {
    const data = readData();
    res.json(data.leads);
});

// Mount API routes
app.use('/api', router);

// Serve index.html for root (only needed for local dev, Netlify handles this via publish dir)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Export for Netlify Functions
module.exports = app;
module.exports.handler = serverless(app);

// Start server if running directly
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}
