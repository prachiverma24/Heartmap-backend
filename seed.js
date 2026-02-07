const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Story = require('./models/Story');

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/heartmap';

const seedStories = [
  {
    title: 'Help Children Access Clean Water',
    description: 'Children in rural communities lack access to clean drinking water and proper nutrition.',
    fullStory: 'In remote villages, families struggle daily to find clean water. Children often miss school to help their parents fetch water from distant sources. Your donation can provide water wells, filtration systems, and nutritious meals to these children, giving them hope for a better future.',
    location: { lat: -1.2921, lng: 36.8219, address: 'Nairobi, Kenya' },
    verified: true,
    totalDonations: 1500,
    goalAmount: 5000,
    media: '/images/story-1.svg',
    videoUrl: 'https://assets5.lottiefiles.com/packages/lf20_zsqpjdlw.json',
    dateCreated: new Date('2025-01-15')
  },
  {
    title: 'Feed Hungry Children',
    description: 'Malnutrition affects millions of children who go to bed hungry every night.',
    fullStory: 'These young children face daily struggles with hunger and malnutrition. Many families cannot afford even one meal a day. Your support can provide nutritious food, vitamins, and hope to these innocent children who deserve a chance at a healthy life.',
    location: { lat: 9.0820, lng: 8.6753, address: 'Abuja, Nigeria' },
    verified: true,
    totalDonations: 800,
    goalAmount: 3000,
    media: '/images/story-2.svg',
    videoUrl: 'https://assets7.lottiefiles.com/packages/lf20_q5pk6p1k.json',
    dateCreated: new Date('2025-02-01')
  },
  {
    title: 'Education for Underprivileged Children',
    description: 'Bright young minds deserve access to education and school supplies.',
    fullStory: 'These children are eager to learn but lack basic school supplies, uniforms, and books. Many walk miles to reach school with empty stomachs. Your donation can provide education materials, meals, and the opportunity for these children to build a brighter future through learning.',
    location: { lat: 23.8103, lng: 90.4125, address: 'Dhaka, Bangladesh' },
    verified: true,
    totalDonations: 2000,
    goalAmount: 4000,
    media: '/images/story-3.svg',
    videoUrl: 'https://assets9.lottiefiles.com/packages/lf20_myejiggj.json',
    dateCreated: new Date('2025-01-20')
  },
  {
    title: 'Medical Care for Syrian Refugee Children',
    description: 'Displaced refugee children need urgent medical attention and healthcare supplies.',
    fullStory: 'These young refugees fled war and violence, arriving in camps with nothing. Many suffer from treatable diseases but lack access to basic medical care. Your donation can provide medicine, vaccinations, and doctor visits that could save their lives.',
    location: { lat: 33.5138, lng: 36.2765, address: 'Damascus, Syria' },
    verified: true,
    totalDonations: 1200,
    goalAmount: 6000,
    media: '/images/story-4.svg',
    videoUrl: 'https://assets3.lottiefiles.com/packages/lf20_cbrbre30.json',
    dateCreated: new Date('2025-02-10')
  },
  {
    title: 'Shelter for Homeless Children',
    description: 'Street children need safe shelter, warm meals, and protection from harsh conditions.',
    fullStory: 'These children sleep on streets, exposed to dangers and harsh weather. They deserve a safe place to rest, nutritious food, and a chance at a normal childhood. Your support can provide them with a warm bed, meals, and the care they desperately need.',
    location: { lat: 28.6139, lng: 77.2090, address: 'New Delhi, India' },
    verified: true,
    totalDonations: 950,
    goalAmount: 3500,
    media: '/images/story-5.svg',
    videoUrl: 'https://assets4.lottiefiles.com/packages/lf20_touohxv0.json',
    dateCreated: new Date('2025-02-05')
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing stories
    await Story.deleteMany({});
    console.log('🗑️  Cleared existing stories');

    // Insert seed data
    const insertedStories = await Story.insertMany(seedStories);
    console.log(`✅ Successfully seeded ${insertedStories.length} stories`);

    insertedStories.forEach((story, index) => {
      console.log(`  ${index + 1}. ${story.title} - ${story.location.address}`);
    });

    console.log('\n🎉 Database seeding complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
