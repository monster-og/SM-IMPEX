import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_APPLICATIONS,
  INITIAL_ENQUIRIES,
  INITIAL_JOBS,
} from '../data/siteConfig';
import { sanitizeText } from '../utils/helpers';

const STORAGE_KEYS = {
  jobs: 'sm_impex_jobs_v1',
  applications: 'sm_impex_applications_v1',
  enquiries: 'sm_impex_enquiries_v1',
  adminAuth: 'sm_impex_admin_auth_v1',
};

const DEMO_ADMIN = {
  email: 'admin@smimpex.example',
  password: 'SMImpex@2026', // Demo-only credential — replace with backend auth in production
};

const AppContext = createContext(null);

function safeLoad(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function safeSave(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Handle storage quota limits gracefully (e.g., large base64 resume)
  }
}

export function AppProvider({ children }) {
  const [jobs, setJobs] = useState(() => safeLoad(STORAGE_KEYS.jobs, INITIAL_JOBS));
  const [applications, setApplications] = useState(() =>
    safeLoad(STORAGE_KEYS.applications, INITIAL_APPLICATIONS)
  );
  const [enquiries, setEnquiries] = useState(() =>
    safeLoad(STORAGE_KEYS.enquiries, INITIAL_ENQUIRIES)
  );
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    try {
      return window.sessionStorage.getItem(STORAGE_KEYS.adminAuth) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => safeSave(STORAGE_KEYS.jobs, jobs), [jobs]);
  useEffect(() => safeSave(STORAGE_KEYS.applications, applications), [applications]);
  useEffect(() => safeSave(STORAGE_KEYS.enquiries, enquiries), [enquiries]);

  // --- Admin Auth (Demo only; connect Node.js/API auth in production) ---
  const loginAdmin = (email, password) => {
    const cleanEmail = sanitizeText(email).toLowerCase();
    if (cleanEmail === DEMO_ADMIN.email && password === DEMO_ADMIN.password) {
      setIsAdminAuthenticated(true);
      try {
        window.sessionStorage.setItem(STORAGE_KEYS.adminAuth, 'true');
      } catch {
        // ignore
      }
      return { ok: true };
    }
    return {
      ok: false,
      error: 'Invalid credentials. Please use the demo credentials shown below.',
    };
  };

  const logoutAdmin = () => {
    setIsAdminAuthenticated(false);
    try {
      window.sessionStorage.removeItem(STORAGE_KEYS.adminAuth);
    } catch {
      // ignore
    }
  };

  // --- Job CRUD ---
  const addJob = (jobData) => {
    const newJob = {
      id: `job-${Date.now()}`,
      title: sanitizeText(jobData.title),
      category: sanitizeText(jobData.category),
      location: sanitizeText(jobData.location),
      employmentType: sanitizeText(jobData.employmentType),
      experience: sanitizeText(jobData.experience),
      eligibility: sanitizeText(jobData.eligibility),
      summary: sanitizeText(jobData.summary),
      instructions: sanitizeText(jobData.instructions),
      status: jobData.status || 'Draft',
      postedDate: new Date().toISOString().slice(0, 10),
      isSample: false,
    };
    setJobs((prev) => [newJob, ...prev]);
    return newJob;
  };

  const updateJob = (id, updates) => {
    setJobs((prev) =>
      prev.map((job) =>
        job.id === id
          ? {
              ...job,
              ...updates,
              title: updates.title !== undefined ? sanitizeText(updates.title) : job.title,
              category:
                updates.category !== undefined ? sanitizeText(updates.category) : job.category,
              location:
                updates.location !== undefined ? sanitizeText(updates.location) : job.location,
              employmentType:
                updates.employmentType !== undefined
                  ? sanitizeText(updates.employmentType)
                  : job.employmentType,
              experience:
                updates.experience !== undefined
                  ? sanitizeText(updates.experience)
                  : job.experience,
              eligibility:
                updates.eligibility !== undefined
                  ? sanitizeText(updates.eligibility)
                  : job.eligibility,
              summary:
                updates.summary !== undefined ? sanitizeText(updates.summary) : job.summary,
              instructions:
                updates.instructions !== undefined
                  ? sanitizeText(updates.instructions)
                  : job.instructions,
            }
          : job
      )
    );
  };

  const deleteJob = (id) => {
    setJobs((prev) => prev.filter((job) => job.id !== id));
  };

  // --- Applications ---
  const submitApplication = (data) => {
    const record = {
      id: `app-${Date.now()}`,
      name: sanitizeText(data.name),
      phone: sanitizeText(data.phone),
      email: sanitizeText(data.email),
      location: sanitizeText(data.location),
      jobId: data.jobId || '',
      roleTitle: sanitizeText(data.roleTitle),
      experience: sanitizeText(data.experience),
      message: sanitizeText(data.message),
      resumeName: data.resumeName || '',
      resumeSize: data.resumeSize || 0,
      resumeType: data.resumeType || '',
      resumeDataUrl: data.resumeDataUrl || null,
      consentGiven: Boolean(data.consentGiven),
      status: 'New',
      submittedAt: new Date().toISOString(),
      isSample: false,
    };
    setApplications((prev) => [record, ...prev]);
    return record;
  };

  const updateApplicationStatus = (id, status) => {
    setApplications((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
  };

  const deleteApplication = (id) => {
    setApplications((prev) => prev.filter((a) => a.id !== id));
  };

  // --- Corporate Enquiries ---
  const submitEnquiry = (data) => {
    const record = {
      id: `enq-${Date.now()}`,
      companyName: sanitizeText(data.companyName),
      contactPerson: sanitizeText(data.contactPerson),
      phone: sanitizeText(data.phone),
      email: sanitizeText(data.email),
      category: sanitizeText(data.category),
      workerCount: sanitizeText(data.workerCount),
      location: sanitizeText(data.location),
      timeline: sanitizeText(data.timeline),
      message: sanitizeText(data.message),
      consentGiven: Boolean(data.consentGiven),
      status: 'New',
      submittedAt: new Date().toISOString(),
      isSample: false,
    };
    setEnquiries((prev) => [record, ...prev]);
    return record;
  };

  const updateEnquiryStatus = (id, status) => {
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
  };

  const deleteEnquiry = (id) => {
    setEnquiries((prev) => prev.filter((e) => e.id !== id));
  };

  const resetDemoData = () => {
    setJobs(INITIAL_JOBS);
    setApplications(INITIAL_APPLICATIONS);
    setEnquiries(INITIAL_ENQUIRIES);
  };

  const publishedJobs = jobs.filter((job) => job.status === 'Published');

  return (
    <AppContext.Provider
      value={{
        jobs,
        publishedJobs,
        applications,
        enquiries,
        isAdminAuthenticated,
        demoAdmin: DEMO_ADMIN,
        loginAdmin,
        logoutAdmin,
        addJob,
        updateJob,
        deleteJob,
        submitApplication,
        updateApplicationStatus,
        deleteApplication,
        submitEnquiry,
        updateEnquiryStatus,
        deleteEnquiry,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppStore() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppStore must be used inside AppProvider');
  }
  return ctx;
}
