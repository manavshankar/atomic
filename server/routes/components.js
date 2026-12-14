import express from 'express';
import Component from '../models/Component.js';

const router = express.Router();

// Get all components
router.get('/:userId?', async (req, res) => {
  try {
    const userId = req.params.userId;

    const components = await Component.find().populate('category').populate('likes', '_id');

    const componentsWithLiked = components.map(component => {
      // If no user is signed in, skip the 'liked' flag
      const isLiked = userId
        ? component.likes.some(user => user._id.toString() === userId)
        : undefined;

      const baseComponent = {
        ...component.toObject(),
      };

      if (userId) {
        baseComponent.liked = isLiked;
      }

      return baseComponent;
    });

    res.status(200).json(componentsWithLiked);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching components', error: error.message });
  }
});

//Get component created b user
router.get('/profile/:token', async (req, res) => {
  try {
    const component = await Component.find({
      clerkUserId : req.params.token
    })
    if (!component) return res.status(404).json({ message: 'Component not found' });
    console.log(req.params.token);
    
    res.status(200).json(component);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});


// Get component by ID
router.get('/created/:id', async (req, res) => {
  try {
    const component = await Component.findById(req.params.id).populate('category');
    if (!component) return res.status(404).json({ message: 'Component not found' });
    
    // Increment views
    component.views += 1;
    await component.save();
    
    res.status(200).json(component);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// Create a new component
router.post('/', async (req, res) => {
  const component = req.body;
  const newComponent = new Component(component);
  
  try {
    await newComponent.save();
    res.status(201).json(newComponent);
  } catch (error) {
    res.status(409).json({ message: error.message });
  }
});

// Update a component
router.patch('/:id', async (req, res) => {
  try {
    const updatedComponent = await Component.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true }
    );
    res.status(200).json(updatedComponent);
  } catch (error) {
    res.status(409).json({ message: error.message });
  }
});

// Delete a component
router.delete('/:id', async (req, res) => {
  try {
    await Component.findByIdAndRemove(req.params.id);
    res.status(200).json({ message: 'Component deleted successfully' });
  } catch (error) {
    res.status(409).json({ message: error.message });
  }
});

// Get components by category
router.get('/category/:categoryId', async (req, res) => {
  try {
    const components = await Component.find({ category: req.params.categoryId }).populate('category');
    res.status(200).json(components);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

router.post('/like', async (req, res) => {
  const { userId, componentId } = req.body;
  if (!userId || !componentId) {
    return res.status(400).json({ message: 'User must be signed in to like components.' });
  }

  try {
    let isLiked;
    const component = await Component.findById(componentId);

    if (!component) {
      return res.status(404).json({ message: 'Component not found.' });
    }

    const userAlreadyLiked = component.likes.some(id => id.toString() === userId);

    if (userAlreadyLiked) {
      component.likes = component.likes.filter(id => id.toString() !== userId);
      isLiked = false;
    } else {
      component.likes.push(userId);
      isLiked = true;
    }

    await component.save();

    res.status(200).json({
      message: isLiked ? 'Component liked!' : 'Like removed.',
      likeCount: component.likes.length,
      component: {
        ...component.toObject(),
        liked: isLiked
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'An error occurred.', error: error.message });
  }
});



export default router;