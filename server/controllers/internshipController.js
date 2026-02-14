const Internship = require('../models/Internship');

exports.getAll = async (req, res) => {
  try {
    const { search, location, tags, minStipend } = req.query;
    const filter = { active: true };
    
    if (search) filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } }
    ];
    if (location) filter.location = { $regex: location, $options: 'i' };
    if (tags) filter.tags = { $in: tags.split(',') };
    if (minStipend) filter.stipend = { $gte: Number(minStipend) };
    
    const internships = await Internship.find(filter).populate('company').sort({ postedAt: -1 });
    res.json(internships);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id).populate('company');
    if (!internship) return res.status(404).json({ error: 'Not found' });
    res.json(internship);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const internship = await Internship.create(req.body);
    res.status(201).json(internship);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const internship = await Internship.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!internship) return res.status(404).json({ error: 'Not found' });
    res.json(internship);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const internship = await Internship.findByIdAndDelete(req.params.id);
    if (!internship) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
