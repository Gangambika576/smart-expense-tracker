const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Dummy database
let expenses = [];

// Simple AI-like Categorization Engine
const categorize = (title) => {
    const t = title.toLowerCase();
    if (t.includes('food') || t.includes('cafe') || t.includes('dinner') || t.includes('restaurant') || t.includes('groceries')) return 'Food & Dining';
    if (t.includes('uber') || t.includes('lyft') || t.includes('gas') || t.includes('metro') || t.includes('train')) return 'Transport';
    if (t.includes('netflix') || t.includes('spotify') || t.includes('movie') || t.includes('game')) return 'Entertainment';
    if (t.includes('rent') || t.includes('bill') || t.includes('electricity') || t.includes('water')) return 'Bills & Utilities';
    if (t.includes('salary') || t.includes('bonus') || t.includes('dividend')) return 'Income';
    return 'Other';
};

// API Endpoint to get expenses
app.get('/api/expenses', (req, res) => {
    res.json(expenses);
});

// API Endpoint to add an expense
app.post('/api/expenses', (req, res) => {
    const { title, amount } = req.body;
    if (title && amount) {
        const category = categorize(title);
        const newExpense = {
            id: expenses.length + 1,
            title,
            amount: parseFloat(amount),
            category,
            date: new Date().toISOString()
        };
        expenses.push(newExpense);
        res.status(201).json({ 
            message: 'Expense added successfully', 
            expense: newExpense,
            isSmartCategorized: true
        });
    } else {
        res.status(400).json({ message: 'Title and amount are required' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

