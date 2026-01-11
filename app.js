const express = require('express');
const mongoose = require('mongoose');
const env = require('dotenv').config();


const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());



// MongoDB connection
mongoose.connect(`${process.env.DB}`, {

})
const db = mongoose.connection;
db.on('error', () => {
  console.log('Connection error:');
});
db.once('open', () => {
  console.log('Connected to MongoDB');
});

app.use('/users', require('./routers/users'));
app.use('/books', require('./routers/books'));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
