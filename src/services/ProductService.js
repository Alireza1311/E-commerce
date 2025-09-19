import { api } from "../Api";

export const getProduct = () => api.get('/')
export const getProductById = (id) => api.get(`/${id}`)