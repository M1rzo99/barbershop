import mongoose, { Document, Model, Schema } from "mongoose";

export interface IPost extends Document {
  title:       string;
  slug:        string;
  excerpt:     string;
  content:     string;
  category:    string;
  coverImage?: string;
  author:      string;
  publishedAt: Date;
  readMin:     number;
}

const PostSchema = new Schema<IPost>({
  title:       { type: String, required: true },
  slug:        { type: String, required: true, unique: true, lowercase: true },
  excerpt:     { type: String, required: true },
  content:     { type: String, required: true },
  category:    { type: String, required: true },
  coverImage:  { type: String },
  author:      { type: String, required: true, default: "Fade & Blade" },
  publishedAt: { type: Date, required: true, default: Date.now },
  readMin:     { type: Number, required: true, default: 3 },
});

const Post: Model<IPost> =
  mongoose.models.Post ?? mongoose.model<IPost>("Post", PostSchema);

export default Post;
