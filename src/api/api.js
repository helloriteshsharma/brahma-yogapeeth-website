import axios from "axios";
// import API from "./axios";

// ================= AXIOS INSTANCE =================
const api = axios.create({
  baseURL: "http://localhost:8080/api/user",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});



// ================= GALLERY APIs =================
export const getGalleryImages = () => api.get("/gallery");  // done

// ================= TESTIMONIALS APIs =================
export const getTestimonials = () => api.get("/testimonials");  // done

// ================= ENQUIRY API =================
export const sendEnquiry = (data) => api.post("/enquiries", data); // done

// export const createEnrollment = async (data) => {
//   const res = await API_ADMIN.post("/enrollments", data);  //done
//   return res.data;
// };

export const getAllCourses = async () => {  // done
  const res = await api.get("/courses");
  return res.data;
};

export default api;





//  * Create enrollment (USER)
//  */
export const enrollCourse = async (payload) => {
  const res = await api.post("/enrollments", payload);  
  return res.data;
};






