import axios from "axios";

const api = axios.create({ baseURL: "/api" });

export const getMovies = (params) => api.get("/movies", { params }).then((r) => r.data);
export const getMovie = (id) => api.get(`/movies/${id}`).then((r) => r.data);
export const createMovie = (data) => api.post("/movies", data).then((r) => r.data);
export const updateMovie = (id, data) => api.put(`/movies/${id}`, data).then((r) => r.data);
export const deleteMovie = (id) => api.delete(`/movies/${id}`).then((r) => r.data);
export const getStatistics = () => api.get("/statistics").then((r) => r.data);

// Turns any API failure into a clear message for the UI
export function getErrorMessage(err) {
  const errors = err.response?.data?.errors;
  if (errors?.length) return errors.join(", ");
  if (err.request) return "Cannot reach the server. Is the backend running?";
  return "Something went wrong. Please try again.";
}