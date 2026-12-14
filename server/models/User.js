import mongoose from "mongoose";
import { type } from "os";

const userSchema = new mongoose.Schema({
  clerkUserId:{
    type:String,
    required:true,
    unique:true
  },
  fullName:{
    type:String,
    required:true,
  },
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  avatar: {
    type: String,
    default: "https://default-avatar.com/avatar.png",
  },
  bio: {
    type: String,
    maxlength: 200,
    default : ""
  },
  socialLinks: {
    github: String,
    twitter: String,
    website: String,
  },
  likes:{
    type : Number,
    required : true,
    default: 0
  },
  components: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Component", // References UI components created by the user
    },
  ],
  savedComponents: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Component", // References saved UI components
    },
  ],
  followers: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // Users who follow this user
    },
  ],
  following: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // Users this user follows
    },
  ],
  authProvider: {
    type: String,
    enum: ["local", "google", "github"], // Supports OAuth
    default: "local",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const User = mongoose.model("User", userSchema);
export default User