"use client";

import { useState } from "react";
import { UI, VALIDATION } from "@/config/constants";

interface PostFormProps {
  onPost: (title: string | undefined, content: string, author: string, type?: string, tags?: string[]) => Promise<void>;
  loading?: boolean;
}

export default function PostForm({
  onPost,
  loading = false,
}: PostFormProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState(UI.DEFAULT_USERNAME);
  const [type, setType] = useState("text");
  const [tags, setTags] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    try {
      const tagsArray = tags.split(",").map(tag => tag.trim()).filter(tag => tag);
      await onPost(
        title.trim() || undefined,
        content,
        author,
        type,
        tagsArray
      );
      setTitle("");
      setContent("");
      setTags("");
    } catch (error) {
      // Error is handled by the parent component
    }
  };

  return (
    <>
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <input
            type="text"
            placeholder="Post title (optional)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            maxLength={VALIDATION.TITLE_MAX_LENGTH}
          />
        </div>
        <div className="mb-4">
          <input
            type="text"
            placeholder="Your name"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            maxLength={VALIDATION.USERNAME_MAX_LENGTH}
            required
          />
        </div>
        <div className="mb-4">
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="text">Text Post</option>
            <option value="link">Link</option>
            <option value="image">Image</option>
          </select>
        </div>
        <div className="mb-4">
          <textarea
            placeholder={UI.POST_PLACEHOLDER}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            rows={3}
            maxLength={VALIDATION.TWEET_MAX_LENGTH}
            required
          />
        </div>
        <div className="mb-4">
          <input
            type="text"
            placeholder="Tags (comma separated, optional)"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">
            {content.length}/{VALIDATION.POST_MAX_LENGTH}
          </span>
          <button
            type="submit"
            disabled={loading || !content.trim()}
            className="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white px-6 py-2 rounded-full font-medium transition-colors"
          >
            {loading ? UI.POSTING_TEXT : "Post"}
          </button>
        </div>
      </form>
    </div>
    </>
  );
}
