import apiClient from './client';

// Categories
export const fetchCategories = async () => (await apiClient.get('/categories')).data;
export const fetchCategoryBySlug = async (slug) => (await apiClient.get(`/categories/${slug}`)).data;

// Products
export const fetchProducts = async (params = {}) => (await apiClient.get('/products', { params })).data;
export const fetchProductBySlug = async (slug) => (await apiClient.get(`/products/${slug}`)).data;

// Blogs
export const fetchBlogs = async (params = {}) => (await apiClient.get('/blogs', { params })).data;
export const fetchBlogBySlug = async (slug) => (await apiClient.get(`/blogs/${slug}`)).data;

// Gallery
export const fetchGalleryImages = async (params = {}) => (await apiClient.get('/gallery', { params })).data;

// Testimonials
export const fetchTestimonials = async () => (await apiClient.get('/testimonials')).data;

// Inquiries
export const submitInquiry = async (payload) => (await apiClient.post('/inquiries', payload)).data;
