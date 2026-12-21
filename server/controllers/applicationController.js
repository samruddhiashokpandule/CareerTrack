const Application = require("../models/application");
const mongoose = require("mongoose");

// Job type and status enums shared between create and update.
const JOB_TYPES = ["Full-time", "Internship"];
const STATUSES = ["Applied", "Interview", "Selected", "Rejected"];

// Validate YYYY-MM-DD and reject impossible calendar dates (e.g., 2024-02-30).
const validateAppliedDate = (value) => {
  if (value === undefined || value === null || value === "") {
    return { valid: true, message: null };
  }
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return { valid: false, message: "Applied date must be in YYYY-MM-DD format." };
  }
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(`${value}T00:00:00.000Z`);
  if (
    Number.isNaN(date.getTime()) ||
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() + 1 !== month ||
    date.getUTCDate() !== day
  ) {
    return { valid: false, message: "Applied date is not a valid calendar date." };
  }
  return { valid: true, message: null };
};

// Shared validation for create and update operations.
const validateApplicationFields = (data, isUpdate = false) => {
  const cleanedData = { ...data };

  // Trim string fields: company, role, jobLink, notes.
  const stringFields = ["company", "role", "jobLink", "notes"];
  for (const field of stringFields) {
    if (cleanedData[field] !== undefined && cleanedData[field] !== null) {
      if (typeof cleanedData[field] !== "string") {
        return { valid: false, message: `${field} must be a string.` };
      }
      cleanedData[field] = cleanedData[field].trim();
    }
  }

  // Required fields: always checked unless explicitly optional in update.
  if (
    (!isUpdate || cleanedData.company !== undefined) &&
    !cleanedData.company
  ) {
    return { valid: false, message: "Company name is required." };
  }
  if (
    (!isUpdate || cleanedData.role !== undefined) &&
    !cleanedData.role
  ) {
    return { valid: false, message: "Job role is required." };
  }

  // jobType enum check.
  if (
    (!isUpdate || cleanedData.jobType !== undefined) &&
    !JOB_TYPES.includes(cleanedData.jobType)
  ) {
    return {
      valid: false,
      message: "Invalid job type. Must be Full-time or Internship.",
    };
  }

  // status enum check (only when supplied).
  if (
    cleanedData.status !== undefined &&
    !STATUSES.includes(cleanedData.status)
  ) {
    return { valid: false, message: "Invalid application status." };
  }

  // Validate appliedDate only when supplied.
  if (cleanedData.appliedDate !== undefined) {
    const dateValidation = validateAppliedDate(cleanedData.appliedDate);
    if (!dateValidation.valid) {
      return dateValidation;
    }
  }

  return { valid: true, data: cleanedData };
};

// Common Mongoose error handling: map ValidationError/CastError to HTTP 400.
const handleControllerError = (error, res, operation) => {
  console.error(`${operation} error:`, error.message);

  if (error.name === "ValidationError") {
    const messages = Object.values(error.errors || {}).map(
      (err) => err.message
    );
    return res.status(400).json({
      success: false,
      message: messages.join(". ") || error.message,
    });
  }

  if (error.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }

  return res.status(500).json({
    success: false,
    message: `Failed to ${operation.toLowerCase()}.`,
  });
};

// Create a new job or internship application.
const createApplication = async (req, res) => {
  try {
    const validation = validateApplicationFields(req.body);

    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: validation.message,
      });
    }

    // Trim company and role one final time before DB create.
    const trimmedCompany = req.body.company.trim();
    const trimmedRole = req.body.role.trim();

    const application = await Application.create({
      ...validation.data,
      user: req.user.id,
      company: trimmedCompany,
      role: trimmedRole,
    });

    return res.status(201).json({
      success: true,
      message: "Application created successfully!",
      application,
    });
  } catch (error) {
    return handleControllerError(error, res, "Create application");
  }
};

// Get all applications of the logged-in user.
const getApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    return handleControllerError(error, res, "Fetch applications");
  }
};

// Update an existing application.
const updateApplication = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID format.",
      });
    }

    const application = await Application.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found.",
      });
    }

    const allowedFields = [
      "company",
      "role",
      "jobType",
      "status",
      "appliedDate",
      "jobLink",
      "notes",
    ];

    const updateData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    const validation = validateApplicationFields(updateData, true);

    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: validation.message,
      });
    }

    // Apply validated fields to the document.
    Object.keys(validation.data).forEach((field) => {
      application[field] = validation.data[field];
    });

    await application.save();

    return res.status(200).json({
      success: true,
      message: "Application updated successfully!",
      application,
    });
  } catch (error) {
    return handleControllerError(error, res, "Update application");
  }
};

// Delete an application.
const deleteApplication = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID format.",
      });
    }

    const application = await Application.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Application deleted successfully!",
    });
  } catch (error) {
    return handleControllerError(error, res, "Delete application");
  }
};

module.exports = {
  createApplication,
  getApplications,
  updateApplication,
  deleteApplication,
};