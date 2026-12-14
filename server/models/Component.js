import mongoose, { Mongoose } from 'mongoose';

const componentSchema = mongoose.Schema({
  clerkUserId:{
    type:String,
    ref:"User"
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  html: {
    type: String,
    required: true
  },
  css: {
    type: String,
    required: true
  },
  js: {
    type: String,
    required: false
  },
  preview: {
    type: String,
    required: false
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  author: {
    type: String,
    required: true,
    default: 'Anonymous'
  },
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  views: {
    type: Number,
    default: 0
  },
  tags: [{
    type: String,
    trim: true
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Component = mongoose.model('Component', componentSchema);

export default Component;