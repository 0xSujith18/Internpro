const Application = require('../models/Application');

exports.getAll = async (req, res) => {
  try {
    const filter = {};
    if (req.query.userId) filter.user = req.query.userId;
    if (req.query.internshipId) filter.internship = req.query.internshipId;
    if (req.query.status) filter.status = req.query.status;
    
    const applications = await Application.find(filter)
      .populate('user', 'name email university skills')
      .populate({ path: 'internship', populate: { path: 'company' } })
      .sort({ appliedAt: -1 });
    res.json(applications);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const exists = await Application.findOne({ user: req.body.user, internship: req.body.internship });
    if (exists) return res.status(400).json({ error: 'Already applied' });
    
    const application = await Application.create(req.body);
    res.status(201).json(application);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const application = await Application.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!application) return res.status(404).json({ error: 'Not found' });
    res.json(application);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.exportCSV = async (req, res) => {
  try {
    const applications = await Application.find()
      .populate('user', 'name email')
      .populate({ path: 'internship', populate: { path: 'company', select: 'name' } });
    
    const csv = [
      'ID,User,Email,Internship,Company,Status,Applied At',
      ...applications.map(a => 
        `${a._id},${a.user?.name},${a.user?.email},${a.internship?.title},${a.internship?.company?.name},${a.status},${a.appliedAt}`
      )
    ].join('\n');
    
    res.header('Content-Type', 'text/csv');
    res.attachment('applications.csv');
    res.send(csv);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
