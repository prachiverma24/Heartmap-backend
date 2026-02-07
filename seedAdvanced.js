const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Story = require('./models/Story');

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/heartmap';

const advancedStories = [
  {
    title: 'Food Security for Malnourished Children in Rural India',
    description: 'Malnourished children in remote villages desperately need daily nutritious meals and medical attention.',
    fullStory: 'In remote villages across rural India, children face severe malnutrition crisis. Over 45 children under age 10 go to bed hungry every night. Their families earn less than $2 per day and cannot afford even basic food. These children suffer from stunted growth, weakened immunity, and learning disabilities. Without intervention, their future is at risk. Your donation provides: nutritious meals (rice, lentils, vegetables), vitamin supplements, health checkups, and nutrition education for families.',
    location: { lat: 28.6139, lng: 77.2090, address: 'New Delhi, India' },
    verified: true,
    totalDonations: 1250,
    goalAmount: 8000,
    donorCount: 42,
    urgency: 'critical',
    category: 'nutrition',
    media: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&h=600&fit=crop&q=80',
    videoUrl: 'https://assets7.lottiefiles.com/packages/lf20_q5pk6p1k.json',
    dateCreated: new Date('2025-01-15'),
    lastUpdated: new Date('2025-10-30'),
    beneficiaries: 45,
    organization: 'Rural Child Nutrition Initiative'
  },
  {
    title: 'Emergency Shelter for Homeless Street Families',
    description: 'Families with young children sleeping on streets need immediate shelter and basic necessities.',
    fullStory: 'In Mumbai\'s streets, 38 families with children live without shelter. They sleep on sidewalks exposed to monsoon rains, extreme heat, and danger. Parents work as daily laborers but earn barely enough for one meal. Children cannot attend school due to no permanent address. They face health issues, exploitation, and trauma. Your support provides: temporary shelter for 3 months, clean water access, hygiene kits, meals, school enrollment, and job placement assistance for parents to rebuild their lives with dignity.',
    location: { lat: 19.0760, lng: 72.8777, address: 'Mumbai, India' },
    verified: true,
    totalDonations: 2850,
    goalAmount: 12000,
    donorCount: 67,
    urgency: 'critical',
    category: 'shelter',
    media: 'https://images.unsplash.com/photo-1536987333706-fc9adfb10d91?w=800&h=600&fit=crop&q=80',
    videoUrl: 'https://assets4.lottiefiles.com/packages/lf20_touohxv0.json',
    dateCreated: new Date('2025-02-01'),
    lastUpdated: new Date('2025-10-29'),
    beneficiaries: 38,
    organization: 'Street to Home Foundation'
  },
  {
    title: 'Clean Water System for Syrian Refugee Camp',
    description: 'Thousands of refugee families drinking contaminated water - facing deadly cholera outbreak.',
    fullStory: 'In Lebanese refugee camps, over 2,000 Syrian families have no access to clean water. Children and elderly drink from contaminated sources, leading to severe diarrhea, cholera, and typhoid. Women walk 5km daily carrying heavy water containers. Recent outbreak killed 3 children. Urgent need for water purification systems. Your donation installs: solar-powered water filtration units, storage tanks, distribution points, hygiene education, and saves lives by preventing waterborne diseases.',
    location: { lat: 33.8869, lng: 35.5131, address: 'Beirut, Lebanon' },
    verified: true,
    totalDonations: 4200,
    goalAmount: 15000,
    donorCount: 89,
    urgency: 'critical',
    category: 'water',
    media: 'https://images.unsplash.com/photo-1594664427347-c4e8e17e8e6d?w=800&h=600&fit=crop&q=80',
    videoUrl: 'https://assets5.lottiefiles.com/packages/lf20_zsqpjdlw.json',
    dateCreated: new Date('2025-01-20'),
    lastUpdated: new Date('2025-10-31'),
    beneficiaries: 2134,
    organization: 'Water for Life International'
  },
  {
    title: 'Education Program for Street Children in Bangladesh',
    description: 'Children forced to work on streets instead of school - breaking the cycle of poverty through education.',
    fullStory: 'In Dhaka, 87 street children aged 6-14 work selling goods, begging, or scavenging to help families survive. They have never held a pencil or book. Without education, they remain trapped in poverty forever. These bright children dream of becoming teachers, doctors, engineers but have zero opportunity. Your contribution provides: school enrollment, uniforms, books, supplies, daily meals, transportation, tutoring, and gives them the education they desperately deserve for a better future.',
    location: { lat: 23.8103, lng: 90.4125, address: 'Dhaka, Bangladesh' },
    verified: true,
    totalDonations: 1800,
    goalAmount: 6000,
    donorCount: 54,
    urgency: 'high',
    category: 'education',
    media: 'https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=800&h=600&fit=crop&q=80',
    videoUrl: 'https://assets9.lottiefiles.com/packages/lf20_myejiggj.json',
    dateCreated: new Date('2025-02-10'),
    lastUpdated: new Date('2025-10-28'),
    beneficiaries: 87,
    organization: 'Education for All Bangladesh'
  },
  {
    title: 'Medical Clinic for Nairobi Slum Communities',
    description: 'Families dying from treatable diseases - need urgent medical care and medicine.',
    fullStory: 'In Nairobi slums, people die from malaria, TB, and infections that cost $5 to treat. Parents watch children suffer without access to doctors or medicine. Pregnant women give birth without medical help, risking death. No nearby clinic for 50,000 people. Mobile clinic visits once weekly but lacks medicine and equipment. Your support provides: medical consultations, essential medicines, vaccinations, prenatal care, emergency transport, and saves lives that would otherwise be lost to preventable diseases.',
    location: { lat: -1.2921, lng: 36.8219, address: 'Nairobi, Kenya' },
    verified: true,
    totalDonations: 3400,
    goalAmount: 10000,
    donorCount: 76,
    urgency: 'critical',
    category: 'medical',
    media: 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=800&h=600&fit=crop&q=80',
    videoUrl: 'https://assets3.lottiefiles.com/packages/lf20_cbrbre30.json',
    dateCreated: new Date('2025-02-05'),
    lastUpdated: new Date('2025-10-30'),
    beneficiaries: 312,
    organization: 'Nairobi Health Access Program'
  },
  {
    title: 'Elderly Care Program - Abandoned Seniors in Poverty',
    description: 'Senior citizens abandoned by families, living alone in extreme poverty without food or medicine.',
    fullStory: 'In Chennai, 62 elderly people aged 65-89 live alone in extreme poverty. After working their entire lives, they have no pension, savings, or family support. Many have diabetes, heart conditions, arthritis but cannot afford medicine. They skip meals to afford basic needs. Living in isolation, depression, and pain. Your donation provides: daily nutritious meals, essential medicines, doctor visits, companionship programs, and gives them dignity and care they deserve in their final years.',
    location: { lat: 13.0827, lng: 80.2707, address: 'Chennai, India' },
    verified: true,
    totalDonations: 1950,
    goalAmount: 5000,
    donorCount: 48,
    urgency: 'high',
    category: 'elderly',
    media: 'https://images.unsplash.com/photo-1609220136736-443140cffec6?w=800&h=600&fit=crop&q=80',
    videoUrl: 'https://assets5.lottiefiles.com/packages/lf20_zsqpjdlw.json',
    dateCreated: new Date('2025-01-25'),
    lastUpdated: new Date('2025-10-27'),
    beneficiaries: 62,
    organization: 'Senior Care Foundation'
  },
  {
    title: 'Flood Disaster Relief - Families Lost Everything',
    description: 'Families who lost homes, possessions, and livelihoods in devastating floods - need immediate help.',
    fullStory: 'Devastating floods destroyed 156 homes in Nigerian villages. Families lost everything in minutes - homes, clothes, food, livestock, everything. Now living in overcrowded temporary shelters with no food, clean water, or medical care. Children traumatized, cannot attend school. Parents desperately trying to rebuild but have zero resources. Every day without help makes survival harder. Your support provides: emergency food supplies, clean water, medical care, temporary shelter materials, school supplies, and helps families rebuild their lives.',
    location: { lat: 9.0820, lng: 8.6753, address: 'Abuja, Nigeria' },
    verified: true,
    totalDonations: 5600,
    goalAmount: 20000,
    donorCount: 134,
    urgency: 'critical',
    category: 'disaster',
    media: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?w=800&h=600&fit=crop&q=80',
    videoUrl: 'https://assets5.lottiefiles.com/packages/lf20_zsqpjdlw.json',
    dateCreated: new Date('2025-02-15'),
    lastUpdated: new Date('2025-10-31'),
    beneficiaries: 623,
    organization: 'Disaster Relief Network'
  },
  {
    title: 'Winter Clothing for Children in Mountain Villages',
    description: 'Children in freezing mountain regions have no warm clothes, shoes, or blankets - facing harsh winter.',
    fullStory: 'In Pakistan\'s mountain villages, winter temperatures drop to -10°C. 94 children have only one set of torn, thin clothes. They walk barefoot to school in snow. No jackets, blankets, or shoes. Many get frostbite, pneumonia, and miss school due to cold. Families too poor to afford warm clothing. Your support provides: winter jackets, thermal clothes, shoes, blankets, hygiene kits, and protects children from life-threatening cold while restoring their dignity and allowing them to attend school safely.',
    location: { lat: 33.6844, lng: 73.0479, address: 'Islamabad, Pakistan' },
    verified: true,
    totalDonations: 1100,
    goalAmount: 4000,
    donorCount: 34,
    urgency: 'critical',
    category: 'clothing',
    media: 'https://images.unsplash.com/photo-1516733968668-dbdce39c4651?w=800&h=600&fit=crop&q=80',
    videoUrl: 'https://assets4.lottiefiles.com/packages/lf20_touohxv0.json',
    dateCreated: new Date('2025-01-30'),
    lastUpdated: new Date('2025-10-26'),
    beneficiaries: 94,
    organization: 'Mountain Children Relief'
  },
  {
    title: 'Vocational Skills Training for Unemployed Youth',
    description: 'Young adults trapped in poverty cycle - providing job skills training for sustainable employment.',
    fullStory: 'In Bogotá, 73 young people aged 18-25 grew up in poverty without completing education. No job skills or qualifications. Cannot find decent work despite being talented and eager to learn. Families depend on them but they earn nothing. Trapped in hopelessness. Your contribution provides: 6-month vocational training (tailoring, carpentry, computer skills, welding), tools/equipment, internship placement, job placement assistance, and helps them break free from poverty cycle with sustainable income.',
    location: { lat: 4.7110, lng: -74.0721, address: 'Bogotá, Colombia' },
    verified: true,
    totalDonations: 2700,
    goalAmount: 9000,
    donorCount: 61,
    urgency: 'high',
    category: 'training',
    media: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=800&h=600&fit=crop&q=80',
    videoUrl: 'https://assets9.lottiefiles.com/packages/lf20_myejiggj.json',
    dateCreated: new Date('2025-02-08'),
    lastUpdated: new Date('2025-10-29'),
    beneficiaries: 73,
    organization: 'Youth Employment Initiative'
  },
  {
    title: 'Support Program for Single Mothers in Crisis',
    description: 'Single mothers abandoned with children - struggling alone to survive without income or support.',
    fullStory: 'In Manila, 51 single mothers were abandoned by partners and struggle alone caring for 2-4 children each. No education, no job, zero support network. They skip meals so children can eat. Work dangerous jobs for minimal pay. Children stay home alone, missing school and childhood. Living in extreme poverty and desperation. Your support provides: monthly food assistance, childcare while mothers work, job skills training, micro-loans to start small businesses, school supplies for children, and hope for better lives.',
    location: { lat: 14.5995, lng: 120.9842, address: 'Manila, Philippines' },
    verified: true,
    totalDonations: 2100,
    goalAmount: 7000,
    donorCount: 58,
    urgency: 'high',
    category: 'family',
    media: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=800&h=600&fit=crop&q=80',
    videoUrl: 'https://assets5.lottiefiles.com/packages/lf20_zsqpjdlw.json',
    dateCreated: new Date('2025-02-12'),
    lastUpdated: new Date('2025-10-28'),
    beneficiaries: 51,
    organization: 'Single Mothers Support Network'
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    await Story.deleteMany({});
    console.log('🗑️  Cleared existing stories');

    const insertedStories = await Story.insertMany(advancedStories);
    console.log(`\n✅ Successfully seeded ${insertedStories.length} ADVANCED stories with genuine data!\n`);
    
    console.log('📊 SUMMARY OF ADVANCED FEATURES:');
    insertedStories.forEach((story, index) => {
      console.log(`\n${index + 1}. ${story.title}`);
      console.log(`   📍 Location: ${story.location.address}`);
      console.log(`   💰 Raised: $${story.totalDonations} / $${story.goalAmount}`);
      console.log(`   👥 Donors: ${story.donorCount} | Beneficiaries: ${story.beneficiaries}`);
      console.log(`   🚨 Urgency: ${story.urgency.toUpperCase()}`);
      console.log(`   🏢 Organization: ${story.organization}`);
    });

    console.log('\n🎉 Advanced database seeding completed successfully!');
    console.log('✨ New Features: Donor count, Urgency levels, Categories, Beneficiary count, Organizations, Last updated dates');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
