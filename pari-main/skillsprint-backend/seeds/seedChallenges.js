import mongoose from 'mongoose';
import Challenge from '../models/Challenge.js';
import User from '../models/User.js';
import dotenv from 'dotenv';

dotenv.config();

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/skillsprint');
    console.log('Connected to MongoDB');

    // Get or create a demo admin user
    let adminUser = await User.findOne({ email: 'admin@demo.com' });
    if (!adminUser) {
      adminUser = await User.create({
        name: 'Demo Admin',
        email: 'admin@demo.com',
        password: 'admin123',
        role: 'admin',
      });
      console.log('Demo admin user created');
    }

    // Clear existing challenges
    await Challenge.deleteMany({});
    console.log('Cleared existing challenges');

    // Generate 100 demo challenges
    const challengeTopics = [
      'JavaScript',
      'React',
      'Node.js',
      'Python',
      'Java',
      'C++',
      'CSS',
      'HTML',
      'Database',
      'API',
      'Algorithm',
      'Data Structure',
      'Web Design',
      'Mobile App',
      'Cloud Computing',
      'DevOps',
      'Machine Learning',
      'TypeScript',
      'Angular',
      'Vue.js',
    ];

    const challengeTypes = [
      'Build',
      'Debug',
      'Optimize',
      'Implement',
      'Design',
      'Fix',
      'Create',
      'Refactor',
      'Test',
      'Deploy',
    ];

    const difficulties = ['beginner', 'intermediate', 'advanced'];

    const descriptions = [
      'Create a function that solves this problem efficiently.',
      'Debug the given code and find all issues.',
      'Optimize the existing code for better performance.',
      'Implement the required feature from scratch.',
      'Design a solution following best practices.',
      'Fix the bugs in the provided code snippet.',
      'Build a complete solution with all requirements.',
      'Refactor the code to improve maintainability.',
      'Write comprehensive tests for this functionality.',
      'Deploy this application to a live environment.',
    ];

    const challenges = [];
    for (let i = 1; i <= 100; i++) {
      const topic = challengeTopics[Math.floor(Math.random() * challengeTopics.length)];
      const type = challengeTypes[Math.floor(Math.random() * challengeTypes.length)];
      const difficulty = difficulties[Math.floor(Math.random() * difficulties.length)];
      const description = descriptions[Math.floor(Math.random() * descriptions.length)];

      challenges.push({
        title: `${type} ${topic} Challenge #${i}`,
        description: `${description}\n\nTopic: ${topic}\nDifficulty: ${difficulty}\n\nYour task is to complete this challenge by implementing the required functionality. Make sure to handle edge cases and follow best practices.`,
        difficultyLevel: difficulty,
        createdBy: adminUser._id,
        submissionCount: Math.floor(Math.random() * 50),
      });
    }

    // Insert all challenges
    await Challenge.insertMany(challenges);
    console.log(`✅ Successfully created ${challenges.length} demo challenges!`);

    // Display summary
    const beginnerCount = challenges.filter((c) => c.difficultyLevel === 'beginner').length;
    const intermediateCount = challenges.filter((c) => c.difficultyLevel === 'intermediate').length;
    const advancedCount = challenges.filter((c) => c.difficultyLevel === 'advanced').length;

    console.log('\n📊 Challenge Breakdown:');
    console.log(`  Beginner: ${beginnerCount}`);
    console.log(`  Intermediate: ${intermediateCount}`);
    console.log(`  Advanced: ${advancedCount}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
