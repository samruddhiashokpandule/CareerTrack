
import { useState, useEffect } from "react";
import api from "../services/api";

function Applications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [formData, setFormData] = useState({
    company: "",
    role: "",
    jobType: "Full-time",
    status: "Applied",
    appliedDate: "",
    jobLink: "",
    notes: "",
  });

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      company: "",
      role: "",
      jobType: "Full-time",
      status: "Applied",
      appliedDate: "",
      jobLink: "",
      notes: "",
    });
  };

  const fetchApplications = async () => {
    try {
      const response = await api.get("/applications");
      setApplications(response.data.applications);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to fetch applications."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      if (editingId) {
        await api.put(`/applications/${editingId}`, formData);
        setMessage("Application updated successfully!");
      } else {
        await api.post("/applications", formData);
        setMessage("Application added successfully!");
      }

      resetForm();
      await fetchApplications();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to save application."
      );
    }
  };

  const handleEdit = (application) => {
    setEditingId(application._id);

    setFormData({
      company: application.company,
      role: application.role,
      jobType: application.jobType,
      status: application.status,
      appliedDate: application.appliedDate
        ? application.appliedDate.split("T")[0]
        : "",
      jobLink: application.jobLink || "",
      notes: application.notes || "",
    });

    setMessage("");
    setError("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/applications/${id}`);

      setApplications((prev) =>
        prev.filter((application) => application._id !== id)
      );

      setMessage("Application deleted successfully!");
      setError("");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to delete application."
      );
    }
  };

  const filteredApplications = applications.filter((application) => {
    const matchesSearch =
      application.company
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      application.role
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      application.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return <p className="loading-text">Loading applications...</p>;
  }

  return (
    <div className="applications-page">
      <div className="applications-heading">
        <div>
          <h1>My Applications</h1>
          <p>Manage and track all your job and internship applications.</p>
        </div>

        <div className="application-count">
          {applications.length} Applications
        </div>
      </div>

      <div className="application-form-card">
        <div className="section-heading">
          <div>
            <h2>
              {editingId ? "Edit Application" : "Add New Application"}
            </h2>
            <p>
              {editingId
                ? "Update your application details."
                : "Enter the details of a new job opportunity."}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="application-form">
          <div className="form-grid">
            <div className="form-group">
              <label>Company Name *</label>
              <input
                type="text"
                name="company"
                placeholder="e.g. Google"
                value={formData.company}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Job Role *</label>
              <input
                type="text"
                name="role"
                placeholder="e.g. Software Developer"
                value={formData.role}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Job Type</label>
              <select
                name="jobType"
                value={formData.jobType}
                onChange={handleChange}
              >
                <option value="Full-time">Full-time</option>
                <option value="Internship">Internship</option>
              </select>
            </div>

            <div className="form-group">
              <label>Application Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div className="form-group">
              <label>Applied Date</label>
              <input
                type="date"
                name="appliedDate"
                value={formData.appliedDate}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Job Application Link</label>
              <input
                type="url"
                name="jobLink"
                placeholder="https://example.com"
                value={formData.jobLink}
                onChange={handleChange}
              />
            </div>

            <div className="form-group full-width">
              <label>Additional Notes</label>
              <textarea
                name="notes"
                placeholder="Add interview details, reminders, or other notes..."
                value={formData.notes}
                onChange={handleChange}
                rows="3"
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="primary-button">
              {editingId ? "Update Application" : "+ Add Application"}
            </button>

            {editingId && (
              <button
                type="button"
                className="cancel-button"
                onClick={() => {
                  resetForm();
                  setMessage("");
                  setError("");
                }}
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      {message && (
        <div className="alert-message success-message">{message}</div>
      )}

      {error && (
        <div className="alert-message error-message">{error}</div>
      )}

      <div className="application-list-section">
        <div className="section-heading">
          <div>
            <h2>All Applications</h2>
            <p>View and manage your submitted applications.</p>
          </div>
        </div>

        <div className="application-toolbar">
          <input
            type="text"
            className="search-input"
            placeholder="Search company or job role..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            className="filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        {applications.length === 0 ? (
          <div className="empty-state">
            <h3>No applications yet</h3>
            <p>Add your first job or internship application above.</p>
          </div>
        ) : filteredApplications.length === 0 ? (
          <div className="empty-state">
            <h3>No matching applications</h3>
            <p>Try changing your search or status filter.</p>
          </div>
        ) : (
          <div className="application-cards">
            {filteredApplications.map((application) => (
              <div className="application-card" key={application._id}>
                <div className="application-card-header">
                  <div>
                    <h3>{application.company}</h3>
                    <p>{application.role}</p>
                  </div>

                  <span
                    className={`status-badge ${application.status.toLowerCase()}`}
                  >
                    {application.status}
                  </span>
                </div>

                <div className="application-details">
                  <span>{application.jobType}</span>

                  {application.appliedDate && (
                    <span>
                      Applied:{" "}
                      {new Date(application.appliedDate).toLocaleDateString()}
                    </span>
                  )}
                </div>

                {application.notes && (
                  <p className="application-notes">{application.notes}</p>
                )}

                {application.jobLink && (
                  <a
                    href={application.jobLink}
                    target="_blank"
                    rel="noreferrer"
                    className="job-link"
                  >
                    View Job Posting ↗
                  </a>
                )}

                <div className="application-card-actions">
                  <button
                    className="edit-button"
                    onClick={() => handleEdit(application)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-button"
                    onClick={() => handleDelete(application._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Applications;
