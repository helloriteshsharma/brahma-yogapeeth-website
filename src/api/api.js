import axios from "axios";

// ================= AXIOS INSTANCE =================
const api = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// ================= COURSES APIs =================
// export const fetchCourses = () => api.get("/courses");

// ================= GALLERY APIs =================
export const getGalleryImages = () => api.get("/gallery");

// ================= TESTIMONIALS APIs =================
export const getTestimonials = () => api.get("/testimonials");

// ================= ENQUIRY API =================
export const sendEnquiry = (data) =>
  api.post("/enquiries", data);

export default api;


import { dummyCourses } from "../data/dummyCourses";

export const fetchCourses = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        data: dummyCourses
      });
    }, 800); // simulate API delay
  });
};
