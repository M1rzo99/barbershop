import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Post from "@/models/Post";

export async function GET() {
  try {
    await connectDB();
    const posts = await Post.find()
      .sort({ publishedAt: -1 })
      .select("-content")
      .lean();
    return NextResponse.json(posts);
  } catch (err) {
    console.error("[GET /api/posts]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
