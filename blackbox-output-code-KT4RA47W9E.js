// frontend/lib/api.js
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export const fetchProducts = async () => {
  const res = await fetch(`${API_URL}/api/products`);
  return res.json();
};