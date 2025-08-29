import axios from "axios";

const api_url = "http://127.0.0.1:8000/"; // your Django backend URL

const getAuthHeaders = () => {
  const token = localStorage.getItem("access_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

interface UserProfile {
  id: number;
  username: string;
  email: string;
  avatar?: string;
}

interface ProductData {
  id?: number;
  title: string;
  description: string;
  price: number;
  image?: string;
}

interface MessageData {
  receiver_id: number;
  content: string;
}

class Server {
  // ---------------- Auth ----------------
  static login = (email: string, password: string) => {
    return axios.post(`${api_url}token/`, { email, password });
  };

  static refreshToken = (refresh_token: string) => {
    return axios.post(`${api_url}token/refresh/`, { refresh: refresh_token });
  };

  static fetchUserDetailsFromToken = () => {
    return axios.get(`${api_url}user-details/`, {
      headers: getAuthHeaders(),
    });
  };

  // ---------------- Users ----------------
  static fetchAllUsers = () => {
    return axios.get(`${api_url}users/`, { headers: getAuthHeaders() });
  };

  static fetchUserProfile = (id: number) => {
    return axios.get(`${api_url}users/${id}/`, { headers: getAuthHeaders() });
  };

  static updateUserProfile = (id: number, data: Partial<UserProfile>) => {
    return axios.put(`${api_url}users/${id}/`, data, { headers: getAuthHeaders() });
  };

  // ---------------- Products ----------------
  static fetchProducts = () => {
    return axios.get(`${api_url}products/`, { headers: getAuthHeaders() });
  };

  static fetchProductDetails = (id: number) => {
    return axios.get(`${api_url}products/${id}/`, { headers: getAuthHeaders() });
  };

  static addProduct = (data: ProductData) => {
    return axios.post(`${api_url}products/`, data, { headers: getAuthHeaders() });
  };

  static updateProduct = (id: number, data: Partial<ProductData>) => {
    return axios.put(`${api_url}products/${id}/`, data, { headers: getAuthHeaders() });
  };

  static deleteProduct = (id: number) => {
    return axios.delete(`${api_url}products/${id}/`, { headers: getAuthHeaders() });
  };

  // ---------------- Likes ----------------
  static likeProduct = (productId: number) => {
    return axios.post(`${api_url}products/${productId}/like/`, {}, { headers: getAuthHeaders() });
  };

  static unlikeProduct = (productId: number) => {
    return axios.post(`${api_url}products/${productId}/unlike/`, {}, { headers: getAuthHeaders() });
  };

  static fetchProductLikes = (productId: number) => {
    return axios.get(`${api_url}products/${productId}/likes/`, { headers: getAuthHeaders() });
  };

  // ---------------- Messaging ----------------
  static sendMessage = (data: MessageData) => {
    return axios.post(`${api_url}messages/`, data, { headers: getAuthHeaders() });
  };

  static fetchUserConversations = () => {
    return axios.get(`${api_url}conversations/`, { headers: getAuthHeaders() });
  };

  static fetchConversationMessages = (conversationId: number) => {
    return axios.get(`${api_url}conversations/${conversationId}/messages/`, { headers: getAuthHeaders() });
  };

  // ---------------- Search ----------------
  static searchProducts = (query: string) => {
    return axios.get(`${api_url}products/search/?q=${encodeURIComponent(query)}`, { headers: getAuthHeaders() });
  };

  static searchUsers = (query: string) => {
    return axios.get(`${api_url}users/search/?q=${encodeURIComponent(query)}`, { headers: getAuthHeaders() });
  };
}

export default Server;
