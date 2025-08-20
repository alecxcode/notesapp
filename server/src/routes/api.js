const express = require('express');
const router = express.Router();
const Note = require('../models/note');

router.get('/notes', async (req, res) => {
  try {
    const notes = await Note.find();
    res.status(200).json(notes);
  } catch (err) {
    res.status(500).json({ error: 'Failed to read notes' });
  }
});

router.post('/notes/new', async (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: 'Missing title or content' });
  }

  try {
    const newNote = await Note.create({ title, content });
    res.status(201).json(newNote);
  } catch (err) {
    res.status(500).json({ error: 'Error: while note creation' });
  }
});

router.delete('/notes/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const deletedNote = await Note.findByIdAndDelete(id);
    if (!deletedNote) {
      return res.status(404).json({ error: 'Note not found' });
    }
    res.status(200).json({ message: 'Note deletion success' });
  } catch (err) {
    res.status(500).json({ error: 'Error: while note deletion' });
  }
});

module.exports = router; 