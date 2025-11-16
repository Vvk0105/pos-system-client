import axios from "axios";

const API = "http://127.0.0.1:8000/api";

export const getTables = () => axios.get(`${API}/tables/`);
export const occupyTable = (id) => axios.post(`${API}/tables/${id}/occupy/`);

export const getMenu = () => axios.get(`${API}/menu/`);

export const createOrder = (data) => axios.post(`${API}/orders/`, data);
export const getOrder = (id) => axios.get(`${API}/orders/${id}/`);
export const addItems = (id, data) =>
  axios.put(`${API}/orders/${id}/add-items/`, data);
export const completeOrder = (id) =>
  axios.post(`${API}/orders/${id}/complete/`);

export const processPayment = (data) =>
  axios.post(`${API}/payments/`, data);

export const getActiveOrders = () =>
  axios.get(`${API}/orders/active/`);

export const getActiveOrderByTable = (id) =>
  axios.get(`${API}/orders/table/${id}/active/`);