export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatar: string;
  role: "user" | "admin";
}

export interface ReviewReply {
  id: string;
  reviewId: string;
  parentId?: string;
  user: {
    id: string;
    firstName: string;
    lastName: string;
  };
  text: string;
  createdAt: string;
  updatedAt?: string;
  replies?: ReviewReply[];
}

export interface Review {
  id: string;
  productId: string;
  user: {
    id: string;
    firstName: string;
    lastName: string;
  };
  rating: number;
  text: string;
  createdAt: string;
  updatedAt?: string;
  replies?: ReviewReply[];
}

export interface Product {
  _id: string;
  brand: string;
  model: string;
  title: string;
  description: string;
  price: number;
  quantity: number;
  storage: string;
  color: string;
  specs: {
    screen: string;
    camera: string;
    battery: string;
    os: string;
    cpu: string;
    ram: string;
  };
  images: string[];
  author: {
    id: string;
    firstName: string;
    lastName: string;
  };
}
