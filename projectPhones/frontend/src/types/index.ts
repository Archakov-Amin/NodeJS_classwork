export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatar: string;
  role: "user" | "admin";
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