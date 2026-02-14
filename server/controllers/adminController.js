const User = require('../models/User');
const Company = require('../models/Company');
const Internship = require('../models/Internship');
const Application = require('../models/Application');

exports.getAnalytics = async (req, res) => {
  try {
    const [userCount, companyCount, internshipCount, applicationCount] = await Promise.all([
      User.countDocuments(),
      Company.countDocuments(),
      Internship.countDocuments(),
      Application.countDocuments()
    ]);
    
    const applicationsByStatus = await Application.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    
    const recentApplications = await Application.find()
      .populate('user', 'name email')
      .populate('internship', 'title')
      .sort({ appliedAt: -1 })
      .limit(10);
    
    res.json({
      counts: { users: userCount, companies: companyCount, internships: internshipCount, applications: applicationCount },
      applicationsByStatus,
      recentApplications
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
