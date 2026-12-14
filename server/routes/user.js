import express from 'express';
import User from '../models/User.js';

const router = express.Router();

router.post('/register', async(req,res)=>{
    try {
        const { fullName, clerkUserId, username, email, avatar} = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ clerkUserId });
        if (existingUser) {
            return res.status(200).json({ message: "User already exists", userId: existingUser._id });
        }

        // Create a new user entry
        const newUser = new User({
            fullName,
            clerkUserId, // Store Clerk's user ID
            username,
            email,
            avatar
        });

        await User.insertOne(newUser);

        res.status(201).json({ message: "User registered successfully", userId: newUser._id });
        } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
        }
})

router.get('/profile/:token', async(req,res)=>{
    const userId=req.params.token;
    try{
        const findUser=await User.findOne({"clerkUserId":userId});
        if(findUser){
            res.status(200).send(findUser);
        }
    }catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
})

router.post('/update', async (req, res) => {
    const body = req.body;
    console.log(body.clerkUserId);
    if (body && body.clerkUserId) {
        try {
            const response = await User.findOneAndUpdate(
                { clerkUserId: body.clerkUserId },
                { $set: body }, 
                { upsert: true, new: true }    
            );
            console.log(response);
            res.status(200).json({ message: 'Update successful', data: response });
        } catch (err) {
            console.error('Error updating user:', err);
            res.status(500).json({ message: 'Error updating user', error: err });
        }
    } else {
        res.status(400).json({ message: 'Invalid input data' });
    }
});

export default router;