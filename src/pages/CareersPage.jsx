import React, { useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FileText,
  Info,
  MapPin,
  Search,
  Send,
  Upload,
  X,
} from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { useAppStore } from '../store/appStore';
import { formatBytes, formatDate } from '../utils/helpers';

const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx'];
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_INLINE_STORAGE_BYTES = 1.5 * 1024 * 1024; // keep localStorage safe in demo mode

export default function CareersPage() {
  const { publishedJobs, submitApplication } = useAppStore();
  const [searchParams] = useSearchParams();
  const fileInputRef = useRef(null);

  const initialApplyId = searchParams.get('apply') || '';
  const initialJob = publishedJobs.find((j) => j.id === initialApplyId);

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [expandedId, setExpandedId] = useState(initialJob ? initialJob.id : null);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    location: '',
    jobId: initialJob ? initialJob.id : '',
    roleTitle: initialJob ? initialJob.title : '',
    experience: '',
    message: '',
    consentGiven: false,
    website: '', // honeypot
  });
  const [resume, setResume] = useState(null);
  const [resumeError, setResumeError] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);
  const [errors, setErrors] = useState({});
  const [submittedRef, setSubmittedRef] = useState(null);

  const categories = useMemo(() => {
    const set = new Set(publishedJobs.map((j) => j.category));
    return ['All', ...Array.from(set)];
  }, [publishedJobs]);

  const employmentTypes = useMemo(() => {
    const set = new Set(publishedJobs.map((j) => j.employmentType));
    return ['All', ...Array.from(set)];
  }, [publishedJobs]);

  const filteredJobs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return publishedJobs.filter((job) => {
      if (categoryFilter !== 'All' && job.category !== categoryFilter) return false;
      if (typeFilter !== 'All' && job.employmentType !== typeFilter) return false;
      if (!q) return true;
      return (
        job.title.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.category.toLowerCase().includes(q) ||
        job.summary.toLowerCase().includes(q)
      );
    });
  }, [publishedJobs, search, categoryFilter, typeFilter]);

  const handleSelectJob = (job) => {
    setForm((prev) => ({
      ...prev,
      jobId: job.id,
      roleTitle: job.title,
    }));
    const target = document.getElementById('application-form');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFieldChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'jobId') {
      if (value === 'general') {
        setForm((prev) => ({ ...prev, jobId: 'general', roleTitle: 'General Application' }));
      } else {
        const match = publishedJobs.find((j) => j.id === value);
        setForm((prev) => ({
          ...prev,
          jobId: value,
          roleTitle: match ? match.title : '',
        }));
      }
    } else {
      setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    }
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const processFile = (file) => {
    setResumeError('');
    if (!file) return;

    const lowerName = file.name.toLowerCase();
    const hasAllowedExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    if (!hasAllowedExt) {
      setResume(null);
      setResumeError('Only PDF, DOC, or DOCX resume files are allowed.');
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      setResume(null);
      setResumeError('File size exceeds the 5 MB limit. Please upload a smaller file.');
      return;
    }

    if (file.size <= MAX_INLINE_STORAGE_BYTES) {
      const reader = new FileReader();
      reader.onload = () => {
        setResume({
          name: file.name,
          size: file.size,
          type: file.type,
          dataUrl: typeof reader.result === 'string' ? reader.result : null,
        });
      };
      reader.onerror = () => {
        setResume({
          name: file.name,
          size: file.size,
          type: file.type,
          dataUrl: null,
        });
      };
      reader.readAsDataURL(file);
    } else {
      setResume({
        name: file.name,
        size: file.size,
        type: file.type,
        dataUrl: null,
      });
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    processFile(file);
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 8) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.location.trim()) next.location = 'Please enter your current city or location.';
    if (!form.roleTitle.trim()) next.jobId = 'Please select the role you are applying for.';
    if (!form.consentGiven) {
      next.consentGiven = 'Please provide consent so we can review your application.';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.website) return;

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0 || resumeError) {
      setErrors(nextErrors);
      return;
    }

    const record = submitApplication({
      ...form,
      resumeName: resume?.name || '',
      resumeSize: resume?.size || 0,
      resumeType: resume?.type || '',
      resumeDataUrl: resume?.dataUrl || null,
    });

    setSubmittedRef(record.id);
    setForm({
      name: '',
      phone: '',
      email: '',
      location: '',
      jobId: '',
      roleTitle: '',
      experience: '',
      message: '',
      consentGiven: false,
      website: '',
    });
    setResume(null);
    setResumeError('');
    setErrors({});
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <>
      <PageBanner
        breadcrumb="Careers"
        title="Careers & Current Vacancies"
        subtitle="Browse currently published openings and apply online with your contact details and resume."
      />

      <section className="section">
        <div className="container">
          <div className="notice-box amber mb-4">
            <Info size={19} />
            <div>
              <strong>Candidate Advisory:</strong> Submitting an application does not imply a
              guaranteed offer or placement fee. Listings marked as <em>Sample listing</em> are
              demonstration placeholders and can be edited or replaced in the{' '}
              <Link to="/admin" style={{ fontWeight: 600, textDecoration: 'underline' }}>
                Admin Portal
              </Link>
              .
            </div>
          </div>

          <div className="careers-layout mt-4">
            {/* Left: Job Listings */}
            <div>
              <h2 style={{ fontSize: '1.45rem', marginBottom: '16px' }}>
                Open Vacancies ({filteredJobs.length})
              </h2>

              <div className="filter-bar">
                <div className="search-wrap">
                  <Search size={16} aria-hidden="true" />
                  <input
                    type="search"
                    className="form-control"
                    placeholder="Search role, skill, or location..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    aria-label="Search vacancies"
                  />
                </div>
                <select
                  className="form-control"
                  style={{ flex: '0 1 190px' }}
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  aria-label="Filter by category"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === 'All' ? 'All Categories' : cat}
                    </option>
                  ))}
                </select>
                <select
                  className="form-control"
                  style={{ flex: '0 1 160px' }}
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  aria-label="Filter by employment type"
                >
                  {employmentTypes.map((type) => (
                    <option key={type} value={type}>
                      {type === 'All' ? 'All Types' : type}
                    </option>
                  ))}
                </select>
              </div>

              {filteredJobs.length === 0 ? (
                <div className="card empty-state">
                  <Briefcase size={34} />
                  <h3>No matching vacancies found</h3>
                  <p className="mt-1">
                    Try adjusting your filters or submit a general profile using the application
                    form.
                  </p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {filteredJobs.map((job) => {
                    const isExpanded = expandedId === job.id;
                    const isSelected = form.jobId === job.id;
                    return (
                      <article
                        className="job-card"
                        key={job.id}
                        style={
                          isSelected
                            ? { borderColor: 'var(--accent-500)', boxShadow: 'var(--shadow-sm)' }
                            : undefined
                        }
                      >
                        <div className="job-card-top">
                          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                            <span className="badge badge-navy">{job.category}</span>
                            <span className="badge badge-amber">{job.employmentType}</span>
                            {job.isSample && (
                              <span className="badge badge-muted">Sample listing</span>
                            )}
                          </div>
                          <span className="text-sm text-muted">
                            {formatDate(job.postedDate)}
                          </span>
                        </div>

                        <div>
                          <h3>{job.title}</h3>
                          <div className="job-meta">
                            <span className="job-meta-item">
                              <MapPin size={14} aria-hidden="true" />
                              <span>{job.location}</span>
                            </span>
                            <span className="job-meta-item">
                              <Clock size={14} aria-hidden="true" />
                              <span>{job.experience}</span>
                            </span>
                          </div>
                        </div>

                        <p className="job-summary">{job.summary}</p>

                        {isExpanded && (
                          <div
                            style={{
                              background: 'var(--surface)',
                              borderRadius: 'var(--radius-sm)',
                              padding: '16px',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '10px',
                              fontSize: '0.89rem',
                            }}
                          >
                            <div>
                              <strong style={{ color: 'var(--navy-900)' }}>Eligibility: </strong>
                              <span className="text-muted">{job.eligibility || 'To be confirmed'}</span>
                            </div>
                            <div>
                              <strong style={{ color: 'var(--navy-900)' }}>
                                Application Instructions:{' '}
                              </strong>
                              <span className="text-muted">
                                {job.instructions || 'Apply using the online form.'}
                              </span>
                            </div>
                          </div>
                        )}

                        <div className="job-card-footer">
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            onClick={() => setExpandedId(isExpanded ? null : job.id)}
                          >
                            {isExpanded ? (
                              <>
                                <span>Hide Details</span>
                                <ChevronUp size={15} />
                              </>
                            ) : (
                              <>
                                <span>View Details</span>
                                <ChevronDown size={15} />
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-navy'}`}
                            onClick={() => handleSelectJob(job)}
                          >
                            <span>{isSelected ? 'Selected for Apply' : 'Apply for Role'}</span>
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right: Online Job Application Form */}
            <div className="sticky-panel" id="application-form" style={{ scrollMarginTop: '96px' }}>
              <div className="form-card">
                <h2 style={{ fontSize: '1.35rem', marginBottom: '6px' }}>Online Job Application</h2>
                <p className="text-sm text-muted mb-4">
                  Complete the fields below and attach your resume in PDF, DOC, or DOCX format
                  (max 5 MB).
                </p>

                {submittedRef && (
                  <div className="alert alert-success" role="status">
                    <CheckCircle2 size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <strong>Application submitted.</strong>
                      <div>
                        Reference ID: <code>{submittedRef}</code>. Your profile is now visible
                        inside the Admin Dashboard under Candidate Applications.
                      </div>
                    </div>
                  </div>
                )}

                {Object.keys(errors).length > 0 && (
                  <div className="alert alert-error" role="alert">
                    <AlertCircle size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
                    <div>Please complete the highlighted fields before submitting.</div>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate>
                  {/* Honeypot */}
                  <div style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true">
                    <label htmlFor="app-website">Website</label>
                    <input
                      id="app-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={handleFieldChange}
                    />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div className="form-group">
                      <label className="form-label" htmlFor="app-name">
                        Full Name <span className="req">*</span>
                      </label>
                      <input
                        id="app-name"
                        name="name"
                        type="text"
                        className={`form-control${errors.name ? ' error' : ''}`}
                        placeholder="Candidate full name"
                        value={form.name}
                        onChange={handleFieldChange}
                        maxLength={100}
                      />
                      {errors.name && <span className="field-error">{errors.name}</span>}
                    </div>

                    <div className="form-grid">
                      <div className="form-group">
                        <label className="form-label" htmlFor="app-phone">
                          Phone Number <span className="req">*</span>
                        </label>
                        <input
                          id="app-phone"
                          name="phone"
                          type="tel"
                          className={`form-control${errors.phone ? ' error' : ''}`}
                          placeholder="+91 XXXXX XXXXX"
                          value={form.phone}
                          onChange={handleFieldChange}
                          maxLength={24}
                        />
                        {errors.phone && <span className="field-error">{errors.phone}</span>}
                      </div>

                      <div className="form-group">
                        <label className="form-label" htmlFor="app-email">
                          Email <span className="opt">(optional)</span>
                        </label>
                        <input
                          id="app-email"
                          name="email"
                          type="email"
                          className={`form-control${errors.email ? ' error' : ''}`}
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={handleFieldChange}
                          maxLength={120}
                        />
                        {errors.email && <span className="field-error">{errors.email}</span>}
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="app-location">
                        Current Location <span className="req">*</span>
                      </label>
                      <input
                        id="app-location"
                        name="location"
                        type="text"
                        className={`form-control${errors.location ? ' error' : ''}`}
                        placeholder="City / District / State"
                        value={form.location}
                        onChange={handleFieldChange}
                        maxLength={100}
                      />
                      {errors.location && <span className="field-error">{errors.location}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="app-jobId">
                        Role Applied For <span className="req">*</span>
                      </label>
                      <select
                        id="app-jobId"
                        name="jobId"
                        className={`form-control${errors.jobId ? ' error' : ''}`}
                        value={form.jobId}
                        onChange={handleFieldChange}
                      >
                        <option value="">Select a vacancy...</option>
                        {publishedJobs.map((job) => (
                          <option key={job.id} value={job.id}>
                            {job.title}
                          </option>
                        ))}
                        <option value="general">General Application / Other Role</option>
                      </select>
                      {errors.jobId && <span className="field-error">{errors.jobId}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="app-experience">
                        Experience Summary <span className="opt">(optional)</span>
                      </label>
                      <input
                        id="app-experience"
                        name="experience"
                        type="text"
                        className="form-control"
                        placeholder="e.g., 2 years in civil construction / Fresher"
                        value={form.experience}
                        onChange={handleFieldChange}
                        maxLength={140}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="app-resume">
                        Resume Upload <span className="opt">(PDF, DOC, DOCX — max 5 MB)</span>
                      </label>
                      <div
                        className={`file-drop${isDragOver ? ' dragover' : ''}${resume ? ' has-file' : ''}`}
                        onDragOver={(e) => {
                          e.preventDefault();
                          setIsDragOver(true);
                        }}
                        onDragLeave={() => setIsDragOver(false)}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            fileInputRef.current?.click();
                          }
                        }}
                      >
                        <input
                          ref={fileInputRef}
                          id="app-resume"
                          type="file"
                          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                          onChange={(e) => processFile(e.target.files?.[0])}
                        />
                        {resume ? (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%', justifyContent: 'space-between' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', textAlign: 'left', minWidth: 0 }}>
                              <FileText size={20} style={{ color: 'var(--success-text)', flexShrink: 0 }} />
                              <div style={{ minWidth: 0 }}>
                                <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--success-text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                  {resume.name}
                                </div>
                                <div className="field-hint">{formatBytes(resume.size)}</div>
                              </div>
                            </div>
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                setResume(null);
                                if (fileInputRef.current) fileInputRef.current.value = '';
                              }}
                              aria-label="Remove resume file"
                            >
                              <X size={15} />
                            </button>
                          </div>
                        ) : (
                          <>
                            <Upload size={22} style={{ color: 'var(--navy-700)' }} />
                            <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--navy-900)' }}>
                              Click to select or drag &amp; drop resume
                            </div>
                            <div className="field-hint">Allowed: PDF, DOC, DOCX (max 5 MB)</div>
                          </>
                        )}
                      </div>
                      {resumeError && <span className="field-error">{resumeError}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="app-message">
                        Additional Details <span className="opt">(optional)</span>
                      </label>
                      <textarea
                        id="app-message"
                        name="message"
                        className="form-control"
                        style={{ minHeight: '86px' }}
                        placeholder="Mention preferred work location, availability, or relevant certifications..."
                        value={form.message}
                        onChange={handleFieldChange}
                        maxLength={1000}
                      />
                    </div>

                    <div className="form-group">
                      <label className="checkbox-row">
                        <input
                          type="checkbox"
                          name="consentGiven"
                          checked={form.consentGiven}
                          onChange={handleFieldChange}
                        />
                        <span>
                          I consent to SM IMPEX storing and reviewing my application and resume
                          solely for recruitment purposes as described in the{' '}
                          <Link to="/privacy">Privacy Policy</Link>.
                        </span>
                      </label>
                      {errors.consentGiven && (
                        <span className="field-error">{errors.consentGiven}</span>
                      )}
                    </div>

                    <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                      <Send size={17} aria-hidden="true" />
                      <span>Submit Application</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
