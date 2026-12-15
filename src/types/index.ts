export interface Category {
  _id: string;
  name: string;
  description: string;
  icon?: string;
}

export interface Like {
  userId: string;
}

export interface UIComponent {
  _id: string;
  title: string;
  description?: string;
  html: string;
  css: string;
  js?: string;
  category: Pick<Category, "_id" | "name">;
  author: string;
  likes: Like[];
  liked: boolean;
  views: number;
  tags: string[];
  createdAt: string; // JSON gives you a string, not a Date
}

export interface LikeBody {
  userId: string;
  componentId: string;
}