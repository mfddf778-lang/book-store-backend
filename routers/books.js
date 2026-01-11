const express = require('express');
const router = express.Router();
const Book = require('../models/BookSchema');

// get all books    
router.get('/', async (req, res) => {
  try {
    const books = await Book.find({});
    res.json(books);
  }
  catch (error) {
    res.status(500).json({ error: error.message });
  }});
// create a new book
router.post('/pst', async (req, res) => {
    try {
        const { title, author, discrebtion, price, inStock, Category } = req.body;
        if (!title || !author || !discrebtion || !price) {
            return res.status(400).send('Title, author, discrebtion, and price are required');
        }
        const newBook = new Book({ title, author, discrebtion, price, inStock, Category });
        await newBook.save();
        res.status(201).json({ message: 'Book created', book: newBook });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// update a book
router.patch('/:id', async (req, res) => {
    try {
        const bookId = req.params.id;
        const updates = req.body;
        const updatedBook = await Book.findByIdAndUpdate(bookId, updates, { new: true });
        if (!updatedBook) {
            return res.status(404).send('Book not found');
        }
        res.json({ message: 'Book updated', book: updatedBook });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// delete a book
router.delete('/:id', async (req, res) => {
    try {
        const bookId = req.params.id;
        const deletedBook = await Book.findByIdAndDelete(bookId);
        if (!deletedBook) {
            return res.status(404).send('Book not found');
        }
        res.json({ message: 'Book deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;