import axiosInstance from "./axios";

export const getPosts = () => {
  return axiosInstance.get("/posts");
};

export const getDetailPosts = (id: string) => {
  return axiosInstance.get(`/posts/${id}`);
};

export const createPost = (data: { title: string }) => {
  return axiosInstance.post("/posts/add", data);
};

export const updatePost = (id: string, data: { title: string }) => {
  return axiosInstance.put(`/posts/${id}`, data);
};

export const deletePost = (id: string) => {
  return axiosInstance.delete(`/posts/${id}`);
};