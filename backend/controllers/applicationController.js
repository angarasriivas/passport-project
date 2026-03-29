const Application = require('../models/Application');

exports.createApplication = async (req, res) => {
  try {
    const data = { ...req.body, user: req.user._id, status: 'draft' };
    const application = new Application(data);
    await application.save();
    res.status(201).json({ message: 'Draft created', application });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateApplication = async (req, res) => {
  try {
    const { id } = req.params;
    const application = await Application.findOneAndUpdate(
      { _id: id, user: req.user._id, status: 'draft' },
      { ...req.body, lastSavedAt: Date.now() },
      { new: true }
    );
    if (!application) {
      return res.status(404).json({ error: 'Application draft not found' });
    }
    res.json({ message: 'Draft saved', application });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.submitApplication = async (req, res) => {
  try {
    const { id } = req.params;
    const application = await Application.findOneAndUpdate(
      { _id: id, user: req.user._id, status: 'draft' },
      { status: 'submitted', submittedAt: Date.now() },
      { new: true }
    );
    if (!application) {
      return res.status(404).json({ error: 'Application draft not found' });
    }
    res.json({ message: 'Application submitted successfully', application });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getApplications = async (req, res) => {
  try {
    const applications = await Application.find({ user: req.user._id }).sort({ updatedAt: -1 });
    res.json(applications);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getApplicationById = async (req, res) => {
  try {
    const { id } = req.params;
    const application = await Application.findOne({ _id: id, user: req.user._id });
    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }
    res.json(application);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
