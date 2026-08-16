import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:5000",
});

// ----------------------
// Attach token interceptor
// ----------------------
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});


// ======================
// JOBS
// ======================
export const getAllJobs = () => API.get("/user/jobs/");
export const searchJobs = (keyword) =>
  API.get(`/user/jobs/search?keyword=${keyword}`);
export const filterJobs = () =>
  API.get("/user/jobs/?filter=skills");


// ======================
// APPLY
// ======================
export const applyJob = (id) =>
  API.post(`/user/applications/apply/${id}`);


// ======================
// MY APPLICATIONS
// ======================
export const getMyApplications = () =>
  API.get("/user/applications/my-applications");

export const getJobTracker = () =>
  API.get("/user/applications/my-jobs");


// ======================
// SAVED JOBS
// ======================
export const saveJob = (id) =>
  API.post(`/user/saved-jobs/${id}`);

export const getSavedJobs = () =>
  API.get("/user/saved-jobs/");

export const deleteSavedJob = (id) =>
  API.delete(`/user/saved-jobs/${id}`);


// ======================
// PROFILE (IMPORTANT PART)
// ======================
export const getUserProfile = async () => {
  const res = await API.get("/user/profile/me");
  return res.data;
};

export const updateProfile = (data) =>
  API.put("/user/profile/update", data);

export const checkProfile = () =>
  API.get("/user/profile/check");

export const getProfileCompletion = () =>
  API.get("/user/profile/completion");


// ==============================
// ADD THIS TO userApi.js
// Correct Activity Page APIs
// ==============================


// ======================
// ACTIVITY PAGE (USE THESE)
// ======================

// Main applications list for My Applications tab
export const getMyApplications = async () => {
  const res = await API.get("/user/applications/my-applications");
  return res.data;
};

// Job tracker with recruiter status updates
export const getMyJobTracker = async () => {
  const res = await API.get("/user/applications/my-jobs");
  return res.data;
};

// Saved Jobs tab
export const getSavedJobs = async () => {
  const res = await API.get("/user/saved-jobs/");
  return res.data;
};

// Remove saved job
export const deleteSavedJob = async (id) => {
  const res = await API.delete(`/user/saved-jobs/${id}`);
  return res.data;
};



// ======================
// NOTIFICATIONS (Bell Icon)
// ======================

// All notifications
export const getNotifications = async () => {
  const res = await API.get("/user/notifications/");
  return res.data;
};

// Bell unread count
export const getUnreadNotificationCount = async () => {
  const res = await API.get("/user/notifications/unread-count");
  return res.data;
};

// Mark one as read
export const markNotificationRead = async (id) => {
  const res = await API.put(`/user/notifications/read/${id}`);
  return res.data;
};

// Mark all as read
export const markAllNotificationsRead = async () => {
  const res = await API.put("/user/notifications/read-all");
  return res.data;
};