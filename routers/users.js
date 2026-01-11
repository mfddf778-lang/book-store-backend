const express = require('express');
const router = express.Router();
const User = require('../models/UserSchema');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');



// get all users
router.get('/', async (req, res) => {
  try {
    const users = await User.find({});
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// create a new user
router.post('/register', async(req, res) => {
 try {
  console.log('POST /users/register body:', req.body);
   const { username, email, password } = req.body;
   if (!email || !password || !username) {
     return res.status(400).send('Email and password are required');
   }
   let user = await User.findOne({ email });
   if (user) {
     return res.status(400).send('User already exists');
   }
   const hashedPassword = await bcrypt.hash(password, 10);
   const newUser = new User({ username, email, password: hashedPassword });
   await newUser.save();
   
   let token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET || 'your-default-secret', { expiresIn: '7d' });
   // Return user info and token, excluding password
   const userResponse = {
     id: newUser._id,
     username: newUser.username,
     email: newUser.email,
     createdAt: newUser.createdAt
   };
   res.status(201).json({ message: 'User created', user: userResponse, token });
 
  } catch (error) {
   res.status(500).json({ error: error.message });
 }
});
// login user
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).send('Email and password are required');
    } 
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).send('Invalid email or password');
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).send('Invalid email or password');
    }
    
    // Generate token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'your-default-secret', { expiresIn: '7d' });
    
    // Return user info and token
    const userResponse = {
      id: user._id,
      username: user.username,
      email: user.email,
      createdAt: user.createdAt
    };
    res.status(200).json({ message: 'Login successful', user: userResponse, token });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }});

//update user
router.patch('/:id', async (req, res) => {
  try {
    const { id } = req.params;  
    const updates = req.body;
    if (updates.password) {
      updates.password = await bcrypt.hash(updates.password, 10);
    } 
    const updatedUser = await User.findByIdAndUpdate(id, updates, { new: true });
    if (!updatedUser) {
      return res.status(404).send('User not found');
    } 
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ error: error.message });
  } }); 
// delete user
router.delete('/:id', async (req, res) => {
  try { 
    const {id}  = req.params;
    const deletedUser = await User.findByIdAndDelete(id);
    if (!deletedUser) {
      return res.status(404).send('User not found');
    } 
    res.send('User deleted');
  } catch (error) {
    res.status(500).json({ error: error.message });
  }});

module.exports = router;    