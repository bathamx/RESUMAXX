
import API from "./api";

// Upload resume and generate AI analysis
export const uploadResume = async (formData) => {
  const response = await API.post("/resumes/upload", formData);
  return response.data;
};


// Get all resumes belonging to the logged-in user
export const getMyResumes = async () => {
  const response = await API.get("/resumes");
  return response.data;
};

// Get a specific resume and its AI analysis
export const getResumeById = async (resumeId) => {
  const response = await API.get(`/resumes/${resumeId}`);
  return response.data;
};
