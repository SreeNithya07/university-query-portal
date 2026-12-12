
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config();

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// MongoDB connection
let connectionPromise = null;

async function connectDB() {
    if (mongoose.connection.readyState === 1) return;

    if (!connectionPromise) {
        connectionPromise = mongoose.connect(process.env.MONGODB_URI)
            .catch(err => {
                connectionPromise = null;
                throw err;
            });
    }

    await connectionPromise;
}

// Query database structure
const querySchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    studentName: String,
    studentId: String,
    category: String,
    issue: String,
    department: String,
    description: String,
    extraDetails: { type: mongoose.Schema.Types.Mixed, default: {} },
    status: { type: String, default: 'Submitted' },
    departmentResponse: { type: String, default: '' },
    createdAt: String,
    updatedAt: String
});

const Query = mongoose.models.Query ||
    mongoose.model('Query', querySchema);

// Connect before accessing API routes
app.use('/api', async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (err) {
        console.error('MongoDB connection error:', err);
        res.status(500).json({ message: 'Database connection failed.' });
    }
});

// Get all queries
app.get('/api/queries', async (req, res) => {
    try {
        const queries = await Query.find().sort({ createdAt: -1 });
        res.json(queries);
    } catch (err) {
        res.status(500).json({ message: 'Unable to fetch queries.' });
    }
});

// Submit a query
app.post('/api/queries', async (req, res) => {
    try {
        const b = req.body;

        if (!b.category || !b.issue || !b.department || !b.description?.trim()) {
            return res.status(400).json({
                message: 'Complete the required fields.'
            });
        }

        const now = new Date().toISOString();

        const q = new Query({
            id: 'QRY-' + Date.now().toString().slice(-7),
            studentName: b.studentName || 'Demo Student',
            studentId: b.studentId || 'STU-1001',
            category: b.category,
            issue: b.issue,
            department: b.department,
            description: b.description.trim(),
            extraDetails: b.extraDetails || {},
            status: 'Submitted',
            departmentResponse: '',
            createdAt: now,
            updatedAt: now
        });

        await q.save();

        res.status(201).json(q);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Unable to submit query.' });
    }
});

// Update query status and response
app.patch('/api/queries/:id', async (req, res) => {
    try {
        const { status, departmentResponse } = req.body;

        const allowedStatuses = [
            'Submitted',
            'In Progress',
            'Need More Information',
            'Resolved'
        ];

        if (status && !allowedStatuses.includes(status)) {
            return res.status(400).json({ message: 'Invalid status.' });
        }

        const update = {
            updatedAt: new Date().toISOString()
        };

        if (status) update.status = status;

        if (departmentResponse !== undefined) {
            update.departmentResponse = departmentResponse;
        }

        const q = await Query.findOneAndUpdate(
            { id: req.params.id },
            { $set: update },
            { new: true }
        );

        if (!q) {
            return res.status(404).json({ message: 'Ticket not found.' });
        }

        res.json(q);
    } catch (err) {
        res.status(500).json({ message: 'Unable to update query.' });
    }
});

// Local development
if (require.main === module) {
    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
        console.log(`Portal running at http://localhost:${PORT}`);
    });
}

// Vercel
module.exports = app;
