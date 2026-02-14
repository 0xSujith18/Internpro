const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/internpro';

// Minimal schemas for seeding
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  university: String,
  skills: [String]
});
const companySchema = new mongoose.Schema({
  name: String,
  industry: String,
  location: String
});
const internshipSchema = new mongoose.Schema({
  title: String,
  company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
  description: String,
  location: String,
  stipend: Number,
  durationWeeks: Number,
  tags: [String],
  postedAt: Date
});
const applicationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  internship: { type: mongoose.Schema.Types.ObjectId, ref: 'Internship' },
  status: String,
  appliedAt: Date
});

const User = mongoose.model('User', userSchema);
const Company = mongoose.model('Company', companySchema);
const Internship = mongoose.model('Internship', internshipSchema);
const Application = mongoose.model('Application', applicationSchema);

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function sample(arr, n) {
  const out = [];
  while (out.length < n) {
    const v = arr[Math.floor(Math.random() * arr.length)];
    if (!out.includes(v)) out.push(v);
  }
  return out;
}

function makeName(i) {
  return `User ${i}`;
}

function makeEmail(i) {
  return `user${i}@example.com`;
}

async function generateAndSeed() {
  await mongoose.connect(MONGODB_URI, { dbName: 'internpro' });
  console.log('Seeder connected to MongoDB');

  // Clear existing collections (if they exist)
  try {
    await User.deleteMany({});
    await Company.deleteMany({});
    await Internship.deleteMany({});
    await Application.deleteMany({});
  } catch (e) {
    console.warn('Warning clearing collections:', e.message);
  }

  // Generate companies
  const industries = ['FinTech', 'EdTech', 'Health', 'AI', 'E-commerce', 'Energy'];
  const locations = ['Bengaluru', 'Mumbai', 'Delhi', 'Chennai', 'Remote'];
  const companies = [];
  for (let i = 1; i <= 12; i++) {
    companies.push({ name: `Company ${i}`, industry: industries[i % industries.length], location: locations[i % locations.length] });
  }
  const createdCompanies = await Company.insertMany(companies);

  // Generate users
  const skillsPool = ['JavaScript', 'React', 'Node.js', 'Python', 'Django', 'MongoDB', 'SQL', 'HTML', 'CSS', 'TensorFlow'];
  const users = [];
  for (let i = 1; i <= 75; i++) {
    users.push({ name: makeName(i), email: makeEmail(i), university: `University ${randInt(1,20)}`, skills: sample(skillsPool, randInt(2,5)) });
  }
  const createdUsers = await User.insertMany(users);

  // Generate internships
  const titles = ['Frontend Intern','Backend Intern','Fullstack Intern','ML Intern','Data Science Intern','DevOps Intern','Product Intern'];
  const tagsPool = ['React','Node','Python','ML','Data','DevOps','Docker','Kubernetes'];
  const internships = [];
  for (let i = 0; i < 120; i++) {
    const comp = createdCompanies[randInt(0, createdCompanies.length-1)];
    internships.push({
      title: titles[i % titles.length],
      company: comp._id,
      description: `Work on ${titles[i % titles.length]} tasks at ${comp.name}`,
      location: comp.location,
      stipend: [0,5000,10000,15000][randInt(0,3)],
      durationWeeks: [8,10,12,16][randInt(0,3)],
      tags: sample(tagsPool, randInt(1,3)),
      postedAt: new Date(Date.now() - randInt(0,60)*24*3600*1000)
    });
  }
  const createdInternships = await Internship.insertMany(internships);

  // Generate applications
  const statuses = ['applied','shortlisted','rejected','hired'];
  const applications = [];
  for (let i = 0; i < 400; i++) {
    const user = createdUsers[randInt(0, createdUsers.length-1)];
    const internship = createdInternships[randInt(0, createdInternships.length-1)];
    applications.push({ user: user._id, internship: internship._id, status: statuses[randInt(0,statuses.length-1)], appliedAt: new Date(Date.now() - randInt(0,40)*24*3600*1000) });
  }
  const createdApplications = await Application.insertMany(applications);

  // Write dataset to file for reference
  const out = {
    meta: { generatedAt: new Date().toISOString(), counts: { users: createdUsers.length, companies: createdCompanies.length, internships: createdInternships.length, applications: createdApplications.length } },
    companies: companies,
    users: users.slice(0,50),
    internships: internships.slice(0,50),
    applications: applications.slice(0,200)
  };
  const dataDir = path.join(__dirname, '..', 'data');
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(path.join(dataDir, 'synthetic_dataset.json'), JSON.stringify(out, null, 2));

  console.log('Seeding complete:', out.meta.counts);
  await mongoose.disconnect();
}

generateAndSeed().catch(err => { console.error('Seeder error:', err); process.exit(1); });
