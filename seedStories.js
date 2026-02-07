const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Story = require('./models/Story');

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/heartmap';

const realStories = [
  {
    title: 'Food Security for Children in Rural India',
    description: 'Malnourished children in rural villages need daily meals and nutrition support to survive and attend school.',
    fullStory: 'In remote villages of India, children suffer from severe malnutrition. Many families cannot afford even one proper meal a day. These children often go to school on empty stomachs, making it impossible to focus on learning. Without adequate nutrition, they face stunted growth, weakened immune systems, and life-threatening health complications. Your donation can provide nutritious meals, vitamins, and food supplies to help these children grow healthy and strong.',
    location: { lat: 28.6139, lng: 77.2090, address: 'New Delhi, India' },
    verified: true,
    totalDonations: 350,
    goalAmount: 8000,
    donorCount: 12,
    urgency: 'high',
    category: 'nutrition',
    media: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&h=600&fit=crop&q=80',
    videoUrl: 'https://assets7.lottiefiles.com/packages/lf20_q5pk6p1k.json',
    dateCreated: new Date('2025-01-15'),
    lastUpdated: new Date('2025-10-30'),
    beneficiaries: 45,
    organization: 'Rural Health Initiative'
  },
  {
    title: 'Shelter for Homeless Families Living on Streets',
    description: 'Families forced to live on streets without proper shelter, clean water, or sanitation facilities.',
    fullStory: 'Hundreds of families live on the streets with no roof over their heads, exposed to harsh weather, disease, and danger. Parents struggle to keep their children safe while sleeping on sidewalks. They have no access to clean water, toilets, or basic hygiene facilities. Children cannot attend school because they have no permanent address. Your support can provide temporary shelter, basic amenities, and help these families get back on their feet with dignity.',
    location: { lat: 19.0760, lng: 72.8777, address: 'Mumbai, India' },
    verified: true,
    totalDonations: 850,
    goalAmount: 12000,
    donorCount: 28,
    urgency: 'critical',
    category: 'shelter',
    media: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=800&h=600&fit=crop&q=80',
    videoUrl: 'https://assets4.lottiefiles.com/packages/lf20_touohxv0.json',
    dateCreated: new Date('2025-02-01'),
    lastUpdated: new Date('2025-10-29'),
    beneficiaries: 38,
    organization: 'Street to Home Foundation'
  },
  {
    title: 'Clean Water Access for Refugee Camp',
    description: 'Refugee families living in camps without access to clean drinking water, facing waterborne diseases.',
    fullStory: 'In overcrowded refugee camps, thousands of displaced families struggle without clean water. Children drink from contaminated sources, leading to cholera, dysentery, and other deadly waterborne diseases. Women walk miles carrying heavy containers just to find water that may not even be safe. The lack of sanitation facilities adds to their suffering. Your donation can install water filtration systems, provide clean water supplies, and save lives by preventing disease outbreaks.',
    location: { lat: 33.8869, lng: 35.5131, address: 'Beirut, Lebanon' },
    verified: true,
    totalDonations: 0,
    goalAmount: 15000,
    media: 'https://images.unsplash.com/photo-1594664427347-c4e8e17e8e6d?w=800&h=600&fit=crop',
    videoUrl: 'https://assets5.lottiefiles.com/packages/lf20_zsqpjdlw.json',
    dateCreated: new Date('2025-01-20')
  },
  {
    title: 'Education for Street Children',
    description: 'Children forced to work on streets instead of attending school, with no access to education or future opportunities.',
    fullStory: 'These children should be in classrooms, but instead they work on streets selling goods, begging, or scavenging through garbage to help their families survive. They have never held a book or pen. Without education, they are trapped in the cycle of poverty with no hope for a better future. Many are exposed to exploitation, abuse, and dangerous conditions. Your contribution can provide school supplies, uniforms, tuition fees, and give these bright young minds the education they deserve.',
    location: { lat: 23.8103, lng: 90.4125, address: 'Dhaka, Bangladesh' },
    verified: true,
    totalDonations: 0,
    goalAmount: 6000,
    media: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=800&h=600&fit=crop',
    videoUrl: 'https://assets9.lottiefiles.com/packages/lf20_myejiggj.json',
    dateCreated: new Date('2025-02-10')
  },
  {
    title: 'Medical Care for Impoverished Communities',
    description: 'Families suffering from treatable diseases but cannot afford basic medical care or medicines.',
    fullStory: 'In slums and poor neighborhoods, people die from treatable illnesses because they cannot afford to see a doctor or buy medicine. Parents watch their children suffer from infections, malaria, tuberculosis, and other diseases that could be easily cured with proper treatment. Pregnant women give birth without medical assistance, risking their lives and their babies. Your support can provide medical consultations, essential medicines, vaccinations, and emergency healthcare to save lives.',
    location: { lat: -1.2921, lng: 36.8219, address: 'Nairobi, Kenya' },
    verified: true,
    totalDonations: 0,
    goalAmount: 10000,
    media: 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=800&h=600&fit=crop',
    videoUrl: 'https://assets3.lottiefiles.com/packages/lf20_cbrbre30.json',
    dateCreated: new Date('2025-02-05')
  },
  {
    title: 'Support for Elderly Living in Extreme Poverty',
    description: 'Elderly people abandoned and living in extreme poverty with no family support or basic necessities.',
    fullStory: 'These senior citizens have spent their lives working hard, but now in their old age, they are forgotten and abandoned. With no pension or savings, they struggle to afford food, medicine, and shelter. Many have chronic health conditions but cannot access healthcare. They spend their days hungry, lonely, and in pain. Despite their suffering, they maintain their dignity and hope for basic human kindness. Your donation can provide them with meals, medical care, and the respect they deserve in their final years.',
    location: { lat: 13.0827, lng: 80.2707, address: 'Chennai, India' },
    verified: true,
    totalDonations: 0,
    goalAmount: 5000,
    media: 'https://images.unsplash.com/photo-1535483702000-5e2c2b0f1f1d?w=800&h=600&fit=crop',
    videoUrl: 'https://assets5.lottiefiles.com/packages/lf20_zsqpjdlw.json',
    dateCreated: new Date('2025-01-25')
  },
  {
    title: 'Emergency Relief for Disaster-Affected Families',
    description: 'Families who lost everything in natural disasters, now living in temporary shelters without food or supplies.',
    fullStory: 'When floods destroyed their homes, these families lost everything they owned in minutes. Now they live in overcrowded temporary shelters with no proper food, clean water, or medical care. Children are traumatized and have no schools to attend. Parents desperately try to rebuild their lives but have no resources or support. They need immediate help with food, clean water, medical supplies, and materials to rebuild their homes. Every day without assistance makes their situation more desperate.',
    location: { lat: 9.0820, lng: 8.6753, address: 'Abuja, Nigeria' },
    verified: true,
    totalDonations: 0,
    goalAmount: 20000,
    media: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?w=800&h=600&fit=crop',
    videoUrl: 'https://assets5.lottiefiles.com/packages/lf20_zsqpjdlw.json',
    dateCreated: new Date('2025-02-15')
  },
  {
    title: 'Clothing and Basic Necessities for Poor Children',
    description: 'Children wearing torn, dirty clothes with no shoes, suffering in extreme weather conditions.',
    fullStory: 'These children have only one set of worn-out clothes, full of holes and barely holding together. They walk barefoot on hot pavement in summer and freezing ground in winter. They have no blankets, no warm jackets, no basic hygiene supplies. Going to school is embarrassing because other children mock their appearance. Their families cannot afford even the most basic necessities. Your support can provide new clothes, shoes, blankets, hygiene kits, and restore their dignity and confidence.',
    location: { lat: 33.6844, lng: 73.0479, address: 'Islamabad, Pakistan' },
    verified: true,
    totalDonations: 0,
    goalAmount: 4000,
    media: 'https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=800&h=600&fit=crop',
    videoUrl: 'https://assets4.lottiefiles.com/packages/lf20_touohxv0.json',
    dateCreated: new Date('2025-01-30')
  },
  {
    title: 'Vocational Training for Unemployed Youth',
    description: 'Young people with no job opportunities or skills training, trapped in poverty with no way to support their families.',
    fullStory: 'These young adults grew up in poverty and never had opportunities to learn skills or complete education. Without qualifications, they cannot find decent jobs. They want to work and support their families, but no one will hire them. They are talented and eager to learn, but have no access to vocational training programs. Your contribution can provide them with skills training in trades like tailoring, carpentry, computer skills, or other professions that can help them earn a living and break free from poverty.',
    location: { lat: 4.7110, lng: -74.0721, address: 'Bogotá, Colombia' },
    verified: true,
    totalDonations: 0,
    goalAmount: 9000,
    media: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=800&h=600&fit=crop',
    videoUrl: 'https://assets9.lottiefiles.com/packages/lf20_myejiggj.json',
    dateCreated: new Date('2025-02-08')
  },
  {
    title: 'Support for Single Mothers in Extreme Hardship',
    description: 'Single mothers struggling alone to feed and care for their children with no income or support.',
    fullStory: 'These mothers were abandoned by their partners and now struggle alone to care for their children. They have no education, no job, and no one to help them. They skip meals so their children can eat. They work long hours in dangerous conditions for minimal pay. Their children often stay home alone while they work, missing school and childhood. They desperately want to provide better lives for their kids but are trapped in poverty. Your support can provide food assistance, childcare, job training, and hope for these brave mothers.',
    location: { lat: 14.5995, lng: 120.9842, address: 'Manila, Philippines' },
    verified: true,
    totalDonations: 0,
    goalAmount: 7000,
    media: 'https://images.unsplash.com/photo-1516733968668-dbdce39c4651?w=800&h=600&fit=crop',
    videoUrl: 'https://assets5.lottiefiles.com/packages/lf20_zsqpjdlw.json',
    dateCreated: new Date('2025-02-12')
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing stories
    await Story.deleteMany({});
    console.log('🗑️  Cleared existing stories');

    // Insert new stories
    const insertedStories = await Story.insertMany(realStories);
    console.log(`✅ Successfully seeded ${insertedStories.length} real stories to database`);
    
    // Display summary
    insertedStories.forEach((story, index) => {
      console.log(`\n${index + 1}. ${story.title}`);
      console.log(`   Location: ${story.location.address}`);
      console.log(`   Goal: $${story.goalAmount}`);
    });

    console.log('\n🎉 Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
