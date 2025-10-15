require('dotenv').config();
const connectDB = require('../config/db');
const University = require('../models/University');
const Program = require('../models/Program');

(async () => {
  await connectDB();

  await University.deleteMany();
  await Program.deleteMany();

  const uni = await University.create({
    name: 'Stanford University',
    country: 'USA',
    description: 'Top global university for innovation and research',
  });

  await Program.create({
    universityId: uni._id,
    name: 'MS in Computer Science',
    degreeType: 'Masters',
    duration: '2 years',
    requirements: ['GRE', 'TOEFL', 'SOP', 'LORs'],
  });

  console.log('✅ Seed data inserted');
  process.exit();
})();
