const Application = require("../models/application");

// Create a new job or internship application
const createApplication = async (req, res) => {
  try {
    const {
      company,
      role,
      jobType,
      status,
      appliedDate,
      jobLink,
      notes,
    } = req.body;

    if (!company || !role || !jobType) {
      return res.status(400).json({
        success: false,
        message: "Company, role and job type are required.",
      });
    }

    const application = await Application.create({
      user: req.user.id,
      company,
      role,
      jobType,
      status,
      appliedDate,
      jobLink,
      notes,
    });

    return res.status(201).json({
      success: true,
      message: "Application created successfully!",
      application,
    });
  } catch (error) {
    console.error("Create application error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to create application.",
    });
  }
};

// Get all applications of the logged-in user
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
    console.error("Get applications error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch applications.",
    });
  }
};

// Update an existing application
const updateApplication = async (req, res) => {
  try {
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

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        application[field] = req.body[field];
      }
    });

    await application.save();

    return res.status(200).json({
      success: true,
      message: "Application updated successfully!",
      application,
    });
  } catch (error) {
    console.error("Update application error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to update application.",
    });
  }
};

// Delete an application
const deleteApplication = async (req, res) => {
  try {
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
    console.error("Delete application error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to delete application.",
    });
  }
};

module.exports = {
  createApplication,
  getApplications,
  updateApplication,
  deleteApplication,
};