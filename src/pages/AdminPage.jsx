import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Building2,
  Download,
  Edit3,
  Eye,
  FileText,
  Info,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Search,
  Settings,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import { MANPOWER_CATEGORIES } from '../data/siteConfig';
import { useAppStore } from '../store/appStore';
import { exportToCsv, formatBytes, formatDate } from '../utils/helpers';

const APP_STATUSES = ['New', 'Reviewed', 'Shortlisted', 'Interview', 'Archived'];
const ENQ_STATUSES = ['New', 'Contacted', 'In Discussion', 'Closed'];
const JOB_STATUSES = ['Published', 'Draft', 'Closed'];

const EMPTY_JOB_FORM = {
  title: '',
  category: MANPOWER_CATEGORIES[0],
  location: '',
  employmentType: 'Contract',
  experience: '',
  eligibility: '',
  summary: '',
  instructions: '',
  status: 'Published',
};

function statusBadgeClass(status) {
  switch (status) {
    case 'Published':
    case 'Shortlisted':
      return 'badge-success';
    case 'New':
    case 'Interview':
    case 'In Discussion':
      return 'badge-info';
    case 'Draft':
    case 'Reviewed':
    case 'Contacted':
      return 'badge-warning';
    case 'Closed':
    case 'Archived':
      return 'badge-muted';
    default:
      return 'badge-navy';
  }
}

export default function AdminPage() {
  const {
    jobs,
    applications,
    enquiries,
    isAdminAuthenticated,
    demoAdmin,
    loginAdmin,
    logoutAdmin,
    addJob,
    updateJob,
    deleteJob,
    updateApplicationStatus,
    deleteApplication,
    updateEnquiryStatus,
    deleteEnquiry,
    resetDemoData,
  } = useAppStore();

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Dashboard navigation state
  const [activeTab, setActiveTab] = useState('jobs');
  const [appSearch, setAppSearch] = useState('');
  const [appStatusFilter, setAppStatusFilter] = useState('All');
  const [enqSearch, setEnqSearch] = useState('');
  const [enqStatusFilter, setEnqStatusFilter] = useState('All');

  // Modals
  const [jobModalOpen, setJobModalOpen] = useState(false);
  const [editingJobId, setEditingJobId] = useState(null);
  const [jobForm, setJobForm] = useState(EMPTY_JOB_FORM);
  const [jobError, setJobError] = useState('');
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);

  const publishedCount = jobs.filter((j) => j.status === 'Published').length;
  const nonPublishedCount = jobs.length - publishedCount;

  const filteredApps = useMemo(() => {
    const q = appSearch.trim().toLowerCase();
    return applications.filter((a) => {
      if (appStatusFilter !== 'All' && a.status !== appStatusFilter) return false;
      if (!q) return true;
      return (
        a.name.toLowerCase().includes(q) ||
        a.roleTitle.toLowerCase().includes(q) ||
        a.phone.toLowerCase().includes(q) ||
        a.location.toLowerCase().includes(q)
      );
    });
  }, [applications, appSearch, appStatusFilter]);

  const filteredEnquiries = useMemo(() => {
    const q = enqSearch.trim().toLowerCase();
    return enquiries.filter((e) => {
      if (enqStatusFilter !== 'All' && e.status !== enqStatusFilter) return false;
      if (!q) return true;
      return (
        e.companyName.toLowerCase().includes(q) ||
        e.contactPerson.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        e.location.toLowerCase().includes(q)
      );
    });
  }, [enquiries, enqSearch, enqStatusFilter]);

  const handleLogin = (e) => {
    e.preventDefault();
    const res = loginAdmin(loginEmail, loginPassword);
    if (!res.ok) {
      setLoginError(res.error);
    } else {
      setLoginError('');
      setLoginPassword('');
    }
  };

  const openCreateJob = () => {
    setEditingJobId(null);
    setJobForm(EMPTY_JOB_FORM);
    setJobError('');
    setJobModalOpen(true);
  };

  const openEditJob = (job) => {
    setEditingJobId(job.id);
    setJobForm({
      title: job.title,
      category: job.category,
      location: job.location,
      employmentType: job.employmentType,
      experience: job.experience,
      eligibility: job.eligibility,
      summary: job.summary,
      instructions: job.instructions,
      status: job.status,
    });
    setJobError('');
    setJobModalOpen(true);
  };

  const handleSaveJob = (e) => {
    e.preventDefault();
    if (!jobForm.title.trim() || !jobForm.location.trim() || !jobForm.summary.trim()) {
      setJobError('Please fill in Job Title, Location, and Role Summary.');
      return;
    }
    if (editingJobId) {
      updateJob(editingJobId, jobForm);
    } else {
      addJob(jobForm);
    }
    setJobModalOpen(false);
  };

  // --- Login View ---
  if (!isAdminAuthenticated) {
    return (
      <div className="admin-login-wrap">
        <div className="admin-login-card">
          <div style={{ marginBottom: '22px' }}>
            <Link to="/">
              <BrandLogo size={38} />
            </Link>
          </div>

          <h1 style={{ fontSize: '1.5rem', marginBottom: '6px' }}>Admin Portal</h1>
          <p className="text-sm text-muted mb-4">
            Sign in to manage vacancies, candidate applications, and corporate enquiries.
          </p>

          <div className="notice-box amber mb-3" style={{ fontSize: '0.82rem' }}>
            <Info size={16} />
            <div>
              <strong>Demo Credentials:</strong>
              <div>
                Email: <code>{demoAdmin.email}</code>
              </div>
              <div>
                Password: <code>{demoAdmin.password}</code>
              </div>
              <div className="mt-1">
                Replace with secure server-side auth &amp; HTTPS before production launch.
              </div>
            </div>
          </div>

          {loginError && (
            <div className="alert alert-error" role="alert" style={{ fontSize: '0.86rem' }}>
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="admin-email">
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                className="form-control"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@smimpex.example"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="admin-password">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                className="form-control"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter password"
                required
              />
            </div>

            <button type="submit" className="btn btn-navy btn-lg" style={{ width: '100%' }}>
              <Lock size={16} aria-hidden="true" />
              <span>Sign In</span>
            </button>
          </form>

          <div className="mt-4" style={{ textAlign: 'center' }}>
            <Link to="/" className="text-link">
              ← Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // --- Authenticated Admin Dashboard ---
  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <div className="flex-wrap-gap">
          <Link to="/">
            <BrandLogo light size={34} />
          </Link>
          <span className="badge badge-amber">Admin Dashboard</span>
        </div>

        <div className="flex-wrap-gap">
          <Link to="/" className="btn btn-outline-light btn-sm">
            View Public Site
          </Link>
          <button type="button" className="btn btn-outline-light btn-sm" onClick={logoutAdmin}>
            <LogOut size={15} aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      <main className="admin-main">
        {/* KPI Cards */}
        <div className="kpi-grid">
          <div className="kpi-card">
            <div>
              <div className="kpi-value">{publishedCount}</div>
              <div className="kpi-label">Published Vacancies</div>
            </div>
            <div className="kpi-icon">
              <Briefcase size={22} />
            </div>
          </div>
          <div className="kpi-card">
            <div>
              <div className="kpi-value">{nonPublishedCount}</div>
              <div className="kpi-label">Draft / Closed Jobs</div>
            </div>
            <div className="kpi-icon">
              <FileText size={22} />
            </div>
          </div>
          <div className="kpi-card">
            <div>
              <div className="kpi-value">{applications.length}</div>
              <div className="kpi-label">Candidate Applications</div>
            </div>
            <div className="kpi-icon">
              <Users size={22} />
            </div>
          </div>
          <div className="kpi-card">
            <div>
              <div className="kpi-value">{enquiries.length}</div>
              <div className="kpi-label">Corporate Enquiries</div>
            </div>
            <div className="kpi-icon">
              <Building2 size={22} />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="admin-tabs" role="tablist" aria-label="Admin sections">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'jobs'}
            className={`admin-tab${activeTab === 'jobs' ? ' active' : ''}`}
            onClick={() => setActiveTab('jobs')}
          >
            <Briefcase size={16} />
            <span>Vacancies ({jobs.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'applications'}
            className={`admin-tab${activeTab === 'applications' ? ' active' : ''}`}
            onClick={() => setActiveTab('applications')}
          >
            <Users size={16} />
            <span>Applications ({applications.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'enquiries'}
            className={`admin-tab${activeTab === 'enquiries' ? ' active' : ''}`}
            onClick={() => setActiveTab('enquiries')}
          >
            <Building2 size={16} />
            <span>Enquiries ({enquiries.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'settings'}
            className={`admin-tab${activeTab === 'settings' ? ' active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            <Settings size={16} />
            <span>Data &amp; Integration</span>
          </button>
        </div>

        {/* Tab: Vacancies */}
        {activeTab === 'jobs' && (
          <div className="panel">
            <div className="panel-header">
              <div>
                <h2 style={{ fontSize: '1.15rem' }}>Manage Job Vacancies</h2>
                <p className="text-sm text-muted">
                  Only vacancies marked <strong>Published</strong> appear on the public website.
                </p>
              </div>
              <button type="button" className="btn btn-primary btn-sm" onClick={openCreateJob}>
                <Plus size={16} aria-hidden="true" />
                <span>Add Vacancy</span>
              </button>
            </div>

            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Role Title</th>
                    <th>Category</th>
                    <th>Location</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Posted</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.length === 0 ? (
                    <tr>
                      <td colSpan={7} style={{ textAlign: 'center', padding: '32px' }}>
                        No vacancies created yet. Click “Add Vacancy” to publish your first role.
                      </td>
                    </tr>
                  ) : (
                    jobs.map((job) => (
                      <tr key={job.id}>
                        <td>
                          <strong style={{ color: 'var(--navy-900)' }}>{job.title}</strong>
                          {job.isSample && (
                            <span className="badge badge-muted" style={{ marginLeft: '8px' }}>
                              Sample
                            </span>
                          )}
                        </td>
                        <td>{job.category}</td>
                        <td>{job.location}</td>
                        <td>{job.employmentType}</td>
                        <td>
                          <span className={`badge ${statusBadgeClass(job.status)}`}>
                            {job.status}
                          </span>
                        </td>
                        <td>{formatDate(job.postedDate)}</td>
                        <td>
                          <div className="table-actions">
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={() => openEditJob(job)}
                              title="Edit vacancy"
                            >
                              <Edit3 size={14} />
                            </button>
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={() =>
                                updateJob(job.id, {
                                  status: job.status === 'Published' ? 'Closed' : 'Published',
                                })
                              }
                            >
                              {job.status === 'Published' ? 'Close' : 'Publish'}
                            </button>
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              onClick={() => {
                                if (window.confirm(`Delete vacancy "${job.title}"?`)) {
                                  deleteJob(job.id);
                                }
                              }}
                              title="Delete vacancy"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab: Applications */}
        {activeTab === 'applications' && (
          <div className="panel">
            <div className="panel-header">
              <div className="flex-wrap-gap" style={{ flex: 1 }}>
                <div className="search-wrap" style={{ position: 'relative', maxWidth: '300px', width: '100%' }}>
                  <Search
                    size={15}
                    style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-400)' }}
                  />
                  <input
                    type="search"
                    className="form-control"
                    style={{ paddingLeft: '36px' }}
                    placeholder="Search candidates..."
                    value={appSearch}
                    onChange={(e) => setAppSearch(e.target.value)}
                  />
                </div>
                <select
                  className="form-control"
                  style={{ width: 'auto' }}
                  value={appStatusFilter}
                  onChange={(e) => setAppStatusFilter(e.target.value)}
                >
                  <option value="All">All Statuses</option>
                  {APP_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                className="btn btn-outline btn-sm"
                disabled={applications.length === 0}
                onClick={() =>
                  exportToCsv(
                    'sm-impex-applications.csv',
                    applications.map((a) => ({
                      ID: a.id,
                      Name: a.name,
                      Phone: a.phone,
                      Email: a.email,
                      Location: a.location,
                      Role: a.roleTitle,
                      Experience: a.experience,
                      Resume: a.resumeName,
                      Status: a.status,
                      SubmittedAt: a.submittedAt,
                    }))
                  )
                }
              >
                <Download size={14} />
                <span>Export CSV</span>
              </button>
            </div>

            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Candidate</th>
                    <th>Role Applied</th>
                    <th>Location</th>
                    <th>Resume</th>
                    <th>Status</th>
                    <th>Submitted</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredApps.length === 0 ? (
                    <tr>
                      <td colSpan={7} style={{ textAlign: 'center', padding: '32px' }}>
                        No candidate applications match your current filter.
                      </td>
                    </tr>
                  ) : (
                    filteredApps.map((app) => (
                      <tr key={app.id}>
                        <td>
                          <strong style={{ color: 'var(--navy-900)' }}>{app.name}</strong>
                          <div className="text-sm text-muted">{app.phone}</div>
                        </td>
                        <td>{app.roleTitle}</td>
                        <td>{app.location}</td>
                        <td>
                          {app.resumeName ? (
                            <span className="badge badge-navy" title={app.resumeName}>
                              <FileText size={12} />
                              {app.resumeName.length > 18
                                ? `${app.resumeName.slice(0, 15)}...`
                                : app.resumeName}
                            </span>
                          ) : (
                            <span className="text-muted">—</span>
                          )}
                        </td>
                        <td>
                          <select
                            className="form-control"
                            style={{ padding: '6px 10px', fontSize: '0.82rem', width: 'auto' }}
                            value={app.status}
                            onChange={(e) => updateApplicationStatus(app.id, e.target.value)}
                            aria-label={`Status for ${app.name}`}
                          >
                            {APP_STATUSES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td>{formatDate(app.submittedAt)}</td>
                        <td>
                          <div className="table-actions">
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={() => setSelectedApplication(app)}
                              title="View application details"
                            >
                              <Eye size={14} />
                            </button>
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              onClick={() => {
                                if (window.confirm(`Delete application from "${app.name}"?`)) {
                                  deleteApplication(app.id);
                                }
                              }}
                              title="Delete application"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab: Enquiries */}
        {activeTab === 'enquiries' && (
          <div className="panel">
            <div className="panel-header">
              <div className="flex-wrap-gap" style={{ flex: 1 }}>
                <div className="search-wrap" style={{ position: 'relative', maxWidth: '300px', width: '100%' }}>
                  <Search
                    size={15}
                    style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-400)' }}
                  />
                  <input
                    type="search"
                    className="form-control"
                    style={{ paddingLeft: '36px' }}
                    placeholder="Search companies or category..."
                    value={enqSearch}
                    onChange={(e) => setEnqSearch(e.target.value)}
                  />
                </div>
                <select
                  className="form-control"
                  style={{ width: 'auto' }}
                  value={enqStatusFilter}
                  onChange={(e) => setEnqStatusFilter(e.target.value)}
                >
                  <option value="All">All Statuses</option>
                  {ENQ_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                className="btn btn-outline btn-sm"
                disabled={enquiries.length === 0}
                onClick={() =>
                  exportToCsv(
                    'sm-impex-enquiries.csv',
                    enquiries.map((e) => ({
                      ID: e.id,
                      Company: e.companyName,
                      ContactPerson: e.contactPerson,
                      Phone: e.phone,
                      Email: e.email,
                      Category: e.category,
                      Workers: e.workerCount,
                      Location: e.location,
                      Timeline: e.timeline,
                      Status: e.status,
                      SubmittedAt: e.submittedAt,
                    }))
                  )
                }
              >
                <Download size={14} />
                <span>Export CSV</span>
              </button>
            </div>

            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Contact</th>
                    <th>Category</th>
                    <th>Workers</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEnquiries.length === 0 ? (
                    <tr>
                      <td colSpan={7} style={{ textAlign: 'center', padding: '32px' }}>
                        No corporate enquiries match your current filter.
                      </td>
                    </tr>
                  ) : (
                    filteredEnquiries.map((enq) => (
                      <tr key={enq.id}>
                        <td>
                          <strong style={{ color: 'var(--navy-900)' }}>{enq.companyName}</strong>
                        </td>
                        <td>
                          <div>{enq.contactPerson}</div>
                          <div className="text-sm text-muted">{enq.phone}</div>
                        </td>
                        <td>{enq.category}</td>
                        <td>{enq.workerCount || 'TBD'}</td>
                        <td>{enq.location}</td>
                        <td>
                          <select
                            className="form-control"
                            style={{ padding: '6px 10px', fontSize: '0.82rem', width: 'auto' }}
                            value={enq.status}
                            onChange={(e) => updateEnquiryStatus(enq.id, e.target.value)}
                            aria-label={`Status for ${enq.companyName}`}
                          >
                            {ENQ_STATUSES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <div className="table-actions">
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={() => setSelectedEnquiry(enq)}
                              title="View enquiry details"
                            >
                              <Eye size={14} />
                            </button>
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              onClick={() => {
                                if (window.confirm(`Delete enquiry from "${enq.companyName}"?`)) {
                                  deleteEnquiry(enq.id);
                                }
                              }}
                              title="Delete enquiry"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab: Settings */}
        {activeTab === 'settings' && (
          <div className="grid-2">
            <div className="panel">
              <div className="panel-header">
                <h2 style={{ fontSize: '1.12rem' }}>Demo Storage Controls</h2>
              </div>
              <div className="panel-body">
                <p className="text-sm text-muted mb-3">
                  This React application currently persists vacancies, applications, and enquiries
                  inside browser <code>localStorage</code> so every feature can be tested without a
                  running server.
                </p>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => {
                    if (
                      window.confirm(
                        'Reset all vacancies, applications, and enquiries back to the initial demo records?'
                      )
                    ) {
                      resetDemoData();
                    }
                  }}
                >
                  <RotateCcw size={15} />
                  <span>Reset Demo Data</span>
                </button>
              </div>
            </div>

            <div className="panel">
              <div className="panel-header">
                <h2 style={{ fontSize: '1.12rem' }}>Production Checklist</h2>
              </div>
              <div className="panel-body">
                <ul className="prose" style={{ margin: 0, fontSize: '0.9rem' }}>
                  <li>
                    Replace placeholder contacts and verify organisation labels in{' '}
                    <code>src/data/siteConfig.js</code>.
                  </li>
                  <li>
                    Connect <code>submitApplication</code>, <code>submitEnquiry</code>, and job
                    CRUD actions to a secure Node.js API + PostgreSQL or MongoDB database.
                  </li>
                  <li>
                    Store uploaded resumes in private object storage with virus scanning, size/type
                    validation, and role-based access controls.
                  </li>
                  <li>
                    Replace demo login with hashed password / SSO session auth over HTTPS and add
                    optional email alerts on new submissions.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Modal: Add / Edit Job */}
      {jobModalOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="job-modal-title">
          <div className="modal-card">
            <div className="modal-header">
              <h2 id="job-modal-title" style={{ fontSize: '1.2rem' }}>
                {editingJobId ? 'Edit Vacancy' : 'Add New Vacancy'}
              </h2>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setJobModalOpen(false)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveJob}>
              <div className="modal-body">
                {jobError && <div className="alert alert-error">{jobError}</div>}
                <div className="form-grid">
                  <div className="form-group full">
                    <label className="form-label" htmlFor="jf-title">
                      Job Title <span className="req">*</span>
                    </label>
                    <input
                      id="jf-title"
                      type="text"
                      className="form-control"
                      value={jobForm.title}
                      onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="jf-category">
                      Category
                    </label>
                    <select
                      id="jf-category"
                      className="form-control"
                      value={jobForm.category}
                      onChange={(e) => setJobForm({ ...jobForm, category: e.target.value })}
                    >
                      {MANPOWER_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="jf-location">
                      Location <span className="req">*</span>
                    </label>
                    <input
                      id="jf-location"
                      type="text"
                      className="form-control"
                      value={jobForm.location}
                      onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="jf-type">
                      Employment Type
                    </label>
                    <select
                      id="jf-type"
                      className="form-control"
                      value={jobForm.employmentType}
                      onChange={(e) => setJobForm({ ...jobForm, employmentType: e.target.value })}
                    >
                      <option value="Contract">Contract</option>
                      <option value="Full-Time">Full-Time</option>
                      <option value="Full-Time / Contract">Full-Time / Contract</option>
                      <option value="Project-Based">Project-Based</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="jf-status">
                      Status
                    </label>
                    <select
                      id="jf-status"
                      className="form-control"
                      value={jobForm.status}
                      onChange={(e) => setJobForm({ ...jobForm, status: e.target.value })}
                    >
                      {JOB_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group full">
                    <label className="form-label" htmlFor="jf-exp">
                      Experience Required
                    </label>
                    <input
                      id="jf-exp"
                      type="text"
                      className="form-control"
                      placeholder="e.g., 1–3 years / Freshers welcome"
                      value={jobForm.experience}
                      onChange={(e) => setJobForm({ ...jobForm, experience: e.target.value })}
                    />
                  </div>
                  <div className="form-group full">
                    <label className="form-label" htmlFor="jf-elig">
                      Eligibility
                    </label>
                    <input
                      id="jf-elig"
                      type="text"
                      className="form-control"
                      placeholder="Qualification, trade skill, or safety orientation notes"
                      value={jobForm.eligibility}
                      onChange={(e) => setJobForm({ ...jobForm, eligibility: e.target.value })}
                    />
                  </div>
                  <div className="form-group full">
                    <label className="form-label" htmlFor="jf-summary">
                      Role Summary <span className="req">*</span>
                    </label>
                    <textarea
                      id="jf-summary"
                      className="form-control"
                      style={{ minHeight: '90px' }}
                      value={jobForm.summary}
                      onChange={(e) => setJobForm({ ...jobForm, summary: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group full">
                    <label className="form-label" htmlFor="jf-inst">
                      Application Instructions
                    </label>
                    <textarea
                      id="jf-inst"
                      className="form-control"
                      style={{ minHeight: '72px' }}
                      value={jobForm.instructions}
                      onChange={(e) => setJobForm({ ...jobForm, instructions: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setJobModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary btn-sm">
                  {editingJobId ? 'Save Changes' : 'Create Vacancy'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Application Details */}
      {selectedApplication && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="app-detail-title">
          <div className="modal-card">
            <div className="modal-header">
              <h2 id="app-detail-title" style={{ fontSize: '1.2rem' }}>
                Candidate Application Details
              </h2>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setSelectedApplication(null)}
              >
                <X size={18} />
              </button>
            </div>
            <div className="modal-body">
              <div className="detail-grid">
                <div className="detail-item">
                  <span>Candidate Name</span>
                  <strong>{selectedApplication.name}</strong>
                </div>
                <div className="detail-item">
                  <span>Role Applied</span>
                  <strong>{selectedApplication.roleTitle}</strong>
                </div>
                <div className="detail-item">
                  <span>Phone</span>
                  <strong>{selectedApplication.phone}</strong>
                </div>
                <div className="detail-item">
                  <span>Email</span>
                  <strong>{selectedApplication.email || '—'}</strong>
                </div>
                <div className="detail-item">
                  <span>Location</span>
                  <strong>{selectedApplication.location}</strong>
                </div>
                <div className="detail-item">
                  <span>Submitted</span>
                  <strong>{formatDate(selectedApplication.submittedAt)}</strong>
                </div>
                <div className="detail-item" style={{ gridColumn: '1 / -1' }}>
                  <span>Experience Summary</span>
                  <strong>{selectedApplication.experience || '—'}</strong>
                </div>
                <div className="detail-item" style={{ gridColumn: '1 / -1' }}>
                  <span>Resume Attachment</span>
                  {selectedApplication.resumeName ? (
                    <div className="flex-wrap-gap mt-1">
                      <strong>
                        {selectedApplication.resumeName} ({formatBytes(selectedApplication.resumeSize)})
                      </strong>
                      {selectedApplication.resumeDataUrl && (
                        <a
                          href={selectedApplication.resumeDataUrl}
                          download={selectedApplication.resumeName}
                          className="btn btn-navy btn-sm"
                        >
                          <Download size={14} />
                          <span>Download</span>
                        </a>
                      )}
                    </div>
                  ) : (
                    <strong>No file uploaded</strong>
                  )}
                </div>
                <div className="detail-item" style={{ gridColumn: '1 / -1' }}>
                  <span>Additional Notes</span>
                  <strong style={{ fontWeight: 500 }}>
                    {selectedApplication.message || '—'}
                  </strong>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-navy btn-sm"
                onClick={() => setSelectedApplication(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Enquiry Details */}
      {selectedEnquiry && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="enq-detail-title">
          <div className="modal-card">
            <div className="modal-header">
              <h2 id="enq-detail-title" style={{ fontSize: '1.2rem' }}>
                Corporate Enquiry Details
              </h2>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setSelectedEnquiry(null)}
              >
                <X size={18} />
              </button>
            </div>
            <div className="modal-body">
              <div className="detail-grid">
                <div className="detail-item">
                  <span>Company</span>
                  <strong>{selectedEnquiry.companyName}</strong>
                </div>
                <div className="detail-item">
                  <span>Contact Person</span>
                  <strong>{selectedEnquiry.contactPerson}</strong>
                </div>
                <div className="detail-item">
                  <span>Phone</span>
                  <strong>{selectedEnquiry.phone}</strong>
                </div>
                <div className="detail-item">
                  <span>Email</span>
                  <strong>{selectedEnquiry.email || '—'}</strong>
                </div>
                <div className="detail-item">
                  <span>Category</span>
                  <strong>{selectedEnquiry.category}</strong>
                </div>
                <div className="detail-item">
                  <span>Approx. Workers</span>
                  <strong>{selectedEnquiry.workerCount || 'TBD'}</strong>
                </div>
                <div className="detail-item">
                  <span>Location</span>
                  <strong>{selectedEnquiry.location}</strong>
                </div>
                <div className="detail-item">
                  <span>Timeline</span>
                  <strong>{selectedEnquiry.timeline || '—'}</strong>
                </div>
                <div className="detail-item" style={{ gridColumn: '1 / -1' }}>
                  <span>Requirement Message</span>
                  <strong style={{ fontWeight: 500 }}>{selectedEnquiry.message || '—'}</strong>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-navy btn-sm"
                onClick={() => setSelectedEnquiry(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
