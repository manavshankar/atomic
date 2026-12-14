import express from 'express';
import Resource from '../models/Resource.js';

const router = express.Router();

// Get all resources
router.get('/', async (req, res) => {
  try {
    const resources = await Resource.find().populate('category');
    res.status(200).json(resources);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// Get resource by ID
router.get('/:id', async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id).populate('category');
    if (!resource) return res.status(404).json({ message: 'Resource not found' });
    res.status(200).json(resource);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// Create a new resource
router.post('/', async (req, res) => {
  const resource = req.body;
  const newResource = new Resource(resource);
  
  try {
    await newResource.save();
    res.status(201).json(newResource);
  } catch (error) {
    res.status(409).json({ message: error.message });
  }
});

// Update a resource
router.patch('/:id', async (req, res) => {
  try {
    const updatedResource = await Resource.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true }
    );
    res.status(200).json(updatedResource);
  } catch (error) {
    res.status(409).json({ message: error.message });
  }
});

// Delete a resource
router.delete('/:id', async (req, res) => {
  try {
    await Resource.findByIdAndRemove(req.params.id);
    res.status(200).json({ message: 'Resource deleted successfully' });
  } catch (error) {
    res.status(409).json({ message: error.message });
  }
});

// Get resources by category
router.get('/category/:categoryId', async (req, res) => {
  try {
    const resources = await Resource.find({ category: req.params.categoryId }).populate('category');
    res.status(200).json(resources);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

export default router;