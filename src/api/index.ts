import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

// Resource endpoints
export const fetchResources = () => API.get('/resources');
export const fetchResourceById = (id: string) => API.get(`/resources/${id}`);
export const fetchResourcesByCategory = (categoryId: string) => API.get(`/resources/category/${categoryId}`);
export const createResource = (newResource: any) => API.post('/resources', newResource);
export const updateResource = (id: string, updatedResource: any) => API.patch(`/resources/${id}`, updatedResource);
export const deleteResource = (id: string) => API.delete(`/resources/${id}`);

// Category endpoints
export const fetchCategories = () => API.get('/categories');
export const fetchCategoryById = (id: string) => API.get(`/categories/${id}`);
export const createCategory = (newCategory: any) => API.post('/categories', newCategory);
export const updateCategory = (id: string, updatedCategory: any) => API.patch(`/categories/${id}`, updatedCategory);
export const deleteCategory = (id: string) => API.delete(`/categories/${id}`);

// Component endpoints
export const fetchComponents = (userId:string) => API.get(`/components/${userId}`);
export const fetchComponentById = (id: string) => API.get(`/components/created/${id}`);
export const fetchComponentsByUser = (token:string) =>API.get(`./components/profile/${token}`);
export const fetchComponentsByCategory = (categoryId: string) => API.get(`/components/category/${categoryId}`);
export const createComponent = (newComponent: any) => API.post('/components', newComponent);
export const updateComponent = (id: string, updatedComponent: any) => API.patch(`/components/${id}`, updatedComponent);
export const deleteComponent = (id: string) => API.delete(`/components/${id}`);
export const likeComponent = (likeBody : any) => API.post(`/components/like`, likeBody);

// User endpoints
export const registerUser = (newUser : any)=>API.post('/user/register',newUser);
export const fetchProfile = (id:string)=>API.get(`/user/profile/${id}`);
export const updateUser = (updateData : any) => API.post('/user/update',updateData);

export const signUpload = (ext: string, token: string) =>
  API.post("/uploads/sign", { ext }, { headers: { Authorization: `Bearer ${token}` } });

export const deleteUpload = (path: string, token: string) =>
  API.delete("/uploads", { data: { path }, headers: { Authorization: `Bearer ${token}` } });