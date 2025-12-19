import { Post } from "@/types/post";
import { timeAgo } from "@/utils/dateUtils";

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      {post.title && (
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{post.title}</h3>
      )}
      <div className="flex items-center mb-2">
        <div className="font-semibold text-gray-900">{post.author}</div>
        <div className="text-sm text-gray-500 ml-2">
          {timeAgo(post.createdAt)}
        </div>
        <div className="text-xs text-gray-400 ml-2 px-2 py-1 bg-gray-100 rounded">
          {post.type}
        </div>
      </div>
      <p className="text-gray-800 whitespace-pre-wrap mb-2">{post.content}</p>
      {post.tags && post.tags.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {post.tags.map((tag, index) => (
            <span key={index} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
