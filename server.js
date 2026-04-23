const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Dummy database
let expenses = [];

// API Endpoint to get expenses
app.get('/api/expenses', (req, res) => {
    res.json(expenses);
});

// API Endpoint to add an expense
app.post('/api/expenses', (req, res) => {
    const { title, amount } = req.body;
    if (title && amount) {
        const newExpense = {
            id: expenses.length + 1,
            title,
            amount: parseFloat(amount),
            date: new Date().toISOString()
        };
        expenses.push(newExpense);
        res.status(201).json({ message: 'Expense added successfully', expense: newExpense });
    } else {
        res.status(400).json({ message: 'Title and amount are required' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
