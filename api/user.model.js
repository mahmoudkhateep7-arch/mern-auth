import mongoose from "mongoose";

const shapeOfUser = new mongoose.Schema({
  username: { type: String, unique: true },
  email: { type: String, unique: true },
  password: String,
  profilePic: { type: String, default: 'https://picsum.photos/200/300' }
}, { timestamps: true });

export const UserModel = mongoose.model('soso', shapeOfUser);
