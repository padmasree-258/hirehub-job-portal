import axiosInstance from "./axiosInstance";

/* ================= PROFILE ================= */

export const getRecruiterProfile = async () => {
  const res = await axiosInstance.get("/recruiter/profile/");
  return res.data;
};

export const updateRecruiterProfile = async (data) => {
  const res = await axiosInstance.put("/recruiter/profile/update", data);
  return res.data;
};

/* ================= JOBS ================= */

export const addJob = async (jobData) => {
  const res = await axiosInstance.post("/recruiter/jobs/add", jobData);
  return res.data;
};

export const getMyJobs = async () => {
  const res = await axiosInstance.get("/recruiter/jobs/my-jobs");
  return res.data;
};

export const editJob = async (jobId, jobData) => {
  const res = await axiosInstance.put(`/recruiter/jobs/edit/${jobId}`, jobData);
  return res.data;
};

export const closeJob = async (jobId) => {
  const res = await axiosInstance.put(`/recruiter/jobs/close/${jobId}`);
  return res.data;
};

export const getClosedJobs = async () => {
  const res = await axiosInstance.get("/recruiter/jobs/closed-jobs");
  return res.data;
};

/* ================= APPLICANTS ================= */

export const getApplicantsByJob = async (jobId) => {
  const res = await axiosInstance.get(`/recruiter/applicants/${jobId}`);
  return res.data;
};

export const updateApplicantStatus = async (applicationId, status) => {
  const res = await axiosInstance.put(
    `/recruiter/applicants/status/${applicationId}`,
    { status }
  );
  return res.data;
};

export const getApplicantProfile = async (userId) => {
  const res = await axiosInstance.get(
    `/recruiter/applicants/profile/${userId}`
  );
  return res.data;
};