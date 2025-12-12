const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage (temporary, before DB)
let events = [
    { id: '1', title: 'Meeting', start: '2025-11-25T10:00:00', end: '2025-11-25T11:00:00', allDay: false },
    { id: '2', title: 'Lunch', start: '2025-11-26', allDay: true }
];

// Routes
app.get('/api/events', (req, res) => {
    res.json(events);
});

app.post('/api/events', (req, res) => {
    const newEvent = {
        id: String(Date.now()),
        ...req.body
    };
    events.push(newEvent);
    res.status(201).json(newEvent);
});

app.put('/api/events/:id', (req, res) => {
    const { id } = req.params;
    const index = events.findIndex(e => e.id === id);
    if (index !== -1) {
        events[index] = { ...events[index], ...req.body };
        res.json(events[index]);
    } else {
        res.status(404).json({ error: 'Event not found' });
    }
});

app.delete('/api/events/:id', (req, res) => {
    const { id } = req.params;
    events = events.filter(e => e.id !== id);
    res.status(204).send();
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
