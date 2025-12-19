import { Post } from "@/types/post";
import { CONFIG, API_ENDPOINTS } from "@/config/constants";

export const postService = {
  async getPosts(): Promise<Post[]> {
    const token = localStorage.getItem("token");
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}${API_ENDPOINTS.POSTS}`,
      {
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      }
    );
    if (!response.ok) {
      throw new Error("Failed to fetch posts");
    }
    return response.json();
  },

  async createPost(
    title: string | undefined,
    content: string,
    author: string,
    type?: string,
    tags?: string[]
  ): Promise<Post> {
    const token = localStorage.getItem("token");
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}${API_ENDPOINTS.POSTS}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token ? `Bearer ${token}` : "",
        },
        body: JSON.stringify({ title, content, author, type, tags }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to create post");
    }

    return response.json();
  },
};
