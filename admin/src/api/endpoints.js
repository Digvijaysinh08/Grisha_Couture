import apiClient from './client';

// Auth
export const loginAdmin = async (payload) => (await apiClient.post('/auth/login', payload)).data;
export const getMe = async () => (await apiClient.get('/auth/me')).data;

// Dashboard
export const getDashboardStats = async () => (await apiClient.get('/dashboard/stats')).data;

// Categories
export const fetchCategories = async () => (await apiClient.get('/categories', { params: { all: true } })).data;
export const createCategory = async (payload) => (await apiClient.post('/categories', payload)).data;
export const updateCategory = async (id, payload) => (await apiClient.put(`/categories/${id}`, payload)).data;
export const deleteCategory = async (id) => (await apiClient.delete(`/categories/${id}`)).data;

// Products
export const fetchProducts = async (params = {}) => (await apiClient.get('/products', { params })).data;
export const fetchProductById = async (id) => (await apiClient.get(`/products/id/${id}`)).data;
export const createProduct = async (formData) =>
  (await apiClient.post('/products', formData, { headers: { 'Content-Type': 'multipart/form-data' } })).data;
export const updateProduct = async (id, formData) =>
  (await apiClient.put(`/products/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } })).data;
export const deleteProductImage = async (id, publicId) =>
  (await apiClient.delete(`/products/${id}/images/${encodeURIComponent(publicId)}`)).data;
export const deleteProduct = async (id) => (await apiClient.delete(`/products/${id}`)).data;

// Blogs
export const fetchBlogs = async (params = {}) => (await apiClient.get('/blogs', { params })).data;
export const fetchBlogById = async (id) => (await apiClient.get(`/blogs/id/${id}`)).data;
export const createBlog = async (formData) =>
  (await apiClient.post('/blogs', formData, { headers: { 'Content-Type': 'multipart/form-data' } })).data;
export const updateBlog = async (id, formData) =>
  (await apiClient.put(`/blogs/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } })).data;
export const deleteBlog = async (id) => (await apiClient.delete(`/blogs/${id}`)).data;

// Inquiries
export const fetchInquiries = async (params = {}) => (await apiClient.get('/inquiries', { params })).data;
export const updateInquiryStatus = async (id, status) =>
  (await apiClient.put(`/inquiries/${id}/status`, { status })).data;
export const deleteInquiry = async (id) => (await apiClient.delete(`/inquiries/${id}`)).data;

// Gallery
export const fetchGalleryImages = async (params = {}) => (await apiClient.get('/gallery', { params: { all: true, ...params } })).data;
export const createGalleryImage = async (formData) =>
  (await apiClient.post('/gallery', formData, { headers: { 'Content-Type': 'multipart/form-data' } })).data;
export const updateGalleryImage = async (id, formData) =>
  (await apiClient.put(`/gallery/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } })).data;
export const deleteGalleryImage = async (id) => (await apiClient.delete(`/gallery/${id}`)).data;

// Testimonials
export const fetchTestimonials = async () => (await apiClient.get('/testimonials', { params: { all: true } })).data;
export const createTestimonial = async (formData) =>
  (await apiClient.post('/testimonials', formData, { headers: { 'Content-Type': 'multipart/form-data' } })).data;
export const updateTestimonial = async (id, formData) =>
  (await apiClient.put(`/testimonials/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } })).data;
export const deleteTestimonial = async (id) => (await apiClient.delete(`/testimonials/${id}`)).data;
