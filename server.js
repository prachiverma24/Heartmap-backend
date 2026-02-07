const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const socketIo = require('socket.io');

// Load environment variables
dotenv.config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/heartmap';

let isMongoDBConnected = false;

mongoose.connect(MONGODB_URI)
.then(() => {
  console.log('✅ Connected to MongoDB');
  isMongoDBConnected = true;
})
.catch((err) => {
  console.error('❌ MongoDB connection error:', err.message);
  console.log('⚠️  Running in DEMO MODE - using in-memory storage');
  console.log('💡 To enable data persistence, install MongoDB or use MongoDB Atlas');
});

// Import Models
const Story = require('./models/Story');
const Donation = require('./models/Donation');
const ChatMessage = require('./models/ChatMessage');

// (exports for demo-mode access will be set after in-memory vars are defined)

// In-memory storage (fallback when MongoDB is not available)
let inMemoryStories = [
  {
    _id: '1',
    title: 'Help Children Access Clean Water',
    description: 'Children in rural communities lack access to clean drinking water and proper nutrition.',
    fullStory: 'In remote villages, families struggle daily to find clean water. Children often miss school to help their parents fetch water from distant sources. Your donation can provide water wells, filtration systems, and nutritious meals to these children, giving them hope for a better future.',
    location: { lat: -1.2921, lng: 36.8219, address: 'Nairobi, Kenya' },
    verified: true,
    totalDonations: 1500,
    goalAmount: 5000,
  media: '/images/story-1.svg', // user-provided image (replace with real file)
    videoUrl: 'https://assets5.lottiefiles.com/packages/lf20_zsqpjdlw.json', // Hope/Recovery animation
    dateCreated: new Date('2025-01-15')
  },
  {
    _id: '2',
    title: 'Feed Hungry Children',
    description: 'Malnutrition affects millions of children who go to bed hungry every night.',
    fullStory: 'These young children face daily struggles with hunger and malnutrition. Many families cannot afford even one meal a day. Your support can provide nutritious food, vitamins, and hope to these innocent children who deserve a chance at a healthy life.',
    location: { lat: 9.0820, lng: 8.6753, address: 'Abuja, Nigeria' },
    verified: true,
    totalDonations: 800,
    goalAmount: 3000,
  media: '/images/story-2.svg', // user-provided image (replace with real file)
    videoUrl: 'https://assets7.lottiefiles.com/packages/lf20_q5pk6p1k.json', // Medical/Health animation
    dateCreated: new Date('2025-02-01')
  },
  {
    _id: '3',
    title: 'Education for Underprivileged Children',
    description: 'Bright young minds deserve access to education and school supplies.',
    fullStory: 'These children are eager to learn but lack basic school supplies, uniforms, and books. Many walk miles to reach school with empty stomachs. Your donation can provide education materials, meals, and the opportunity for these children to build a brighter future through learning.',
    location: { lat: 23.8103, lng: 90.4125, address: 'Dhaka, Bangladesh' },
    verified: true,
    totalDonations: 2000,
    goalAmount: 4000,
  media: '/images/story-3.svg', // user-provided image (replace with real file)
    videoUrl: 'https://assets9.lottiefiles.com/packages/lf20_myejiggj.json', // Education/Book animation
    dateCreated: new Date('2025-01-20')
  },
  {
    _id: '4',
    title: 'Medical Care for Syrian Refugee Children',
    description: 'Displaced refugee children need urgent medical attention and healthcare supplies.',
    fullStory: 'These young refugees fled war and violence, arriving in camps with nothing. Many suffer from treatable diseases but lack access to basic medical care. Your donation can provide medicine, vaccinations, and doctor visits that could save their lives.',
    location: { lat: 33.5138, lng: 36.2765, address: 'Damascus, Syria' },
    verified: true,
    totalDonations: 1200,
    goalAmount: 6000,
  media: '/images/story-4.svg', // user-provided image (replace with real file)
    videoUrl: 'https://assets3.lottiefiles.com/packages/lf20_cbrbre30.json', // Medical/Heart animation
    dateCreated: new Date('2025-02-10')
  },
  {
    _id: '5',
    title: 'Shelter for Homeless Children',
    description: 'Street children need safe shelter, warm meals, and protection from harsh conditions.',
    fullStory: 'These children sleep on streets, exposed to dangers and harsh weather. They deserve a safe place to rest, nutritious food, and a chance at a normal childhood. Your support can provide them with a warm bed, meals, and the care they desperately need.',
    location: { lat: 28.6139, lng: 77.2090, address: 'New Delhi, India' },
    verified: true,
    totalDonations: 950,
    goalAmount: 3500,
  media: '/images/story-5.svg', // user-provided image (replace with real file)
    videoUrl: 'https://assets4.lottiefiles.com/packages/lf20_touohxv0.json', // Home/Love animation
    dateCreated: new Date('2025-02-05')
  }
];

let inMemoryDonations = [];

// Export demo-mode arrays and flags for route modules that may use them
module.exports.inMemoryStories = inMemoryStories;
module.exports.inMemoryDonations = inMemoryDonations;
module.exports.isMongoDBConnected = isMongoDBConnected;

let inMemoryChatMessages = [
  {
    _id: 'welcome-1',
    username: '🤖 HeartMap Assistant',
    message: 'Welcome to HeartMap! 👋 I\'m here to help you navigate our platform and answer any questions.',
    language: 'en',
    timestamp: new Date()
  },
  {
    _id: 'welcome-2',
    username: '🤖 HeartMap Assistant',
    message: 'Feel free to ask me about donations, story submissions, or how HeartMap connects people in need with generous donors worldwide! 🌍💚',
    language: 'en',
    timestamp: new Date()
  }
];

let storyIdCounter = 6;

// ===============================
// REST API ROUTES
// ===============================

// Get all stories
app.get('/api/stories', async (req, res) => {
  try {
    if (isMongoDBConnected) {
      const stories = await Story.find().sort({ dateCreated: -1 });
      console.log(`📚 Fetched ${stories.length} stories from MongoDB`);
      res.json(stories);
    } else {
      // Return in-memory stories
      const sortedStories = [...inMemoryStories].sort((a, b) => 
        new Date(b.dateCreated) - new Date(a.dateCreated)
      );
      console.log(`📚 Returning ${sortedStories.length} in-memory stories (DEMO MODE)`);
      res.json(sortedStories);
    }
  } catch (error) {
    console.error('❌ Error fetching stories:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get single story by ID
app.get('/api/stories/:id', async (req, res) => {
  try {
    if (isMongoDBConnected) {
      const story = await Story.findById(req.params.id);
      if (!story) {
        return res.status(404).json({ error: 'Story not found' });
      }
      res.json(story);
    } else {
      // Find in-memory story
      const story = inMemoryStories.find(s => s._id === req.params.id);
      if (!story) {
        return res.status(404).json({ error: 'Story not found' });
      }
      res.json(story);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new story
app.post('/api/stories', async (req, res) => {
  try {
    if (isMongoDBConnected) {
      const newStory = new Story(req.body);
      const savedStory = await newStory.save();
      res.status(201).json(savedStory);
    } else {
      // Create in-memory story
      const newStory = {
        _id: String(storyIdCounter++),
        ...req.body,
        totalDonations: 0,
        verified: false,
        dateCreated: new Date()
      };
      inMemoryStories.push(newStory);
      console.log('📝 Story created in memory (DEMO MODE):', newStory.title);
      res.status(201).json(newStory);
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update story (admin verification)
app.put('/api/stories/:id', async (req, res) => {
  try {
    const updatedStory = await Story.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedStory);
  } catch (error) {
    res.status(400).json({ message: 'Error updating story', error: error.message });
  }
});

// Make donation
app.post('/api/donate', async (req, res) => {
  try {
    const { storyId, donorName, amount, email, message } = req.body;
    
    if (isMongoDBConnected) {
      // Create donation record
      const donation = new Donation({
        storyId,
        donorName,
        amount: parseFloat(amount),
        email,
        message,
        date: new Date()
      });
      
      await donation.save();
      
      // Update story's total donations
      const story = await Story.findById(storyId);
      if (story) {
        story.totalDonations += parseFloat(amount);
        await story.save();
      }
      
      res.status(201).json({ message: 'Donation successful', donation });
    } else {
      // Create in-memory donation
      const donation = {
        _id: String(Date.now()),
        storyId,
        donorName,
        amount: parseFloat(amount),
        email,
        message,
        date: new Date()
      };
      inMemoryDonations.push(donation);
      
      // Update story's total donations in memory
      const story = inMemoryStories.find(s => s._id === storyId);
      if (story) {
        story.totalDonations += parseFloat(amount);
      }
      
      console.log('💰 Donation created in memory (DEMO MODE):', amount);
      res.status(201).json({ message: 'Donation successful', donation });
    }
  } catch (error) {
    res.status(400).json({ message: 'Error processing donation', error: error.message });
  }
});

// Get donations for a story
app.get('/api/donations/:storyId', async (req, res) => {
  try {
    if (isMongoDBConnected) {
      const donations = await Donation.find({ storyId: req.params.storyId }).sort({ dateCreated: -1 });
      res.json(donations);
    } else {
      // Return in-memory donations
      const donations = inMemoryDonations
        .filter(d => d.storyId === req.params.storyId)
        .sort((a, b) => new Date(b.dateCreated) - new Date(a.dateCreated));
      res.json(donations);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new donation
app.post('/api/donations', async (req, res) => {
  try {
    if (isMongoDBConnected) {
      const newDonation = new Donation(req.body);
      const savedDonation = await newDonation.save();

      // Update story's total donations
      await Story.findByIdAndUpdate(
        req.body.storyId,
        { $inc: { totalDonations: req.body.amount } }
      );

      res.status(201).json(savedDonation);
    } else {
      // Create in-memory donation
      const newDonation = {
        _id: String(Date.now()),
        ...req.body,
        dateCreated: new Date()
      };
      inMemoryDonations.push(newDonation);

      // Update story's total donations in memory
      const story = inMemoryStories.find(s => s._id === req.body.storyId);
      if (story) {
        story.totalDonations += req.body.amount;
      }

      console.log('💰 Donation created in memory (DEMO MODE):', req.body.amount);
      res.status(201).json(newDonation);
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get all chat messages
app.get('/api/chat', async (req, res) => {
  try {
    if (isMongoDBConnected) {
      const messages = await ChatMessage.find()
        .sort({ timestamp: 1 })
        .limit(100); // Limit to last 100 messages
      res.json(messages);
    } else {
      // Return in-memory chat messages
      const messages = [...inMemoryChatMessages]
        .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
        .slice(-100);
      res.json(messages);
    }
  } catch (error) {
    res.status(500).json({ message: 'Error fetching messages', error: error.message });
  }
});

// Post new chat message
app.post('/api/chat', async (req, res) => {
  try {
    const { username, message, language } = req.body;
    
    if (isMongoDBConnected) {
      const newMessage = new ChatMessage({
        username,
        message,
        language: language || 'en',
        timestamp: new Date()
      });
      
      const savedMessage = await newMessage.save();
      
      // Emit to all connected clients via Socket.io
      io.emit('newMessage', savedMessage);
      
      res.status(201).json(savedMessage);
      
      // AI Bot auto-response after 2-3 seconds
      setTimeout(async () => {
        const botResponse = generateBotResponse(message);
        const botMessage = new ChatMessage({
          username: '🤖 HeartMap Assistant',
          message: botResponse,
          language: language || 'en',
          timestamp: new Date()
        });
        const savedBotMessage = await botMessage.save();
        io.emit('newMessage', savedBotMessage);
        console.log('🤖 Bot responded:', botResponse);
      }, 2000 + Math.random() * 1000);
    } else {
      // Create in-memory chat message
      const newMessage = {
        _id: String(Date.now()),
        username,
        message,
        language: language || 'en',
        timestamp: new Date()
      };
      inMemoryChatMessages.push(newMessage);
      
      // Emit to all connected clients via Socket.io
      io.emit('newMessage', newMessage);
      
      console.log('💬 Chat message created in memory (DEMO MODE)');
      res.status(201).json(newMessage);
      
      // AI Bot auto-response after 2-3 seconds
      setTimeout(() => {
        const botResponse = generateBotResponse(message);
        const botMessage = {
          _id: String(Date.now()),
          username: '🤖 HeartMap Assistant',
          message: botResponse,
          language: language || 'en',
          timestamp: new Date()
        };
        inMemoryChatMessages.push(botMessage);
        io.emit('newMessage', botMessage);
        console.log('🤖 Bot responded in memory (DEMO MODE)');
      }, 2000 + Math.random() * 1000);
    }
  } catch (error) {
    res.status(400).json({ message: 'Error posting message', error: error.message });
  }
});

// ==================== AI BOT RESPONSES ====================

function generateBotResponse(userMessage) {
  const msg = userMessage.toLowerCase();
  
  // Greetings
  if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
    const greetings = [
      "Hello! 👋 Welcome to HeartMap. How can I help you today?",
      "Hi there! 💚 I'm here to help you navigate our platform.",
      "Hey! Thanks for reaching out. What would you like to know?",
      "Hello! I'm the HeartMap Assistant. How can I assist you?"
    ];
    return greetings[Math.floor(Math.random() * greetings.length)];
  }
  
  // Donation questions
  if (msg.includes('donate') || msg.includes('donation') || msg.includes('give')) {
    const donationResponses = [
      "To donate, click on any story card and then click the 'Donate Now' button. Every contribution makes a difference! 💝",
      "You can support any story by clicking 'Donate Now'. All donations go directly to helping those in need. 🌟",
      "Ready to make an impact? Click on a story and select 'Donate Now'. Any amount helps! 💚"
    ];
    return donationResponses[Math.floor(Math.random() * donationResponses.length)];
  }
  
  // Story/Help questions
  if (msg.includes('story') || msg.includes('help') || msg.includes('submit')) {
    const storyResponses = [
      "To submit a story, go to the Admin page and fill out the form. Our team will review and verify it. 📝",
      "You can share stories of people in need through our Admin page. Click 'Submit Story' in the navigation. ✨",
      "Have a story to share? Visit the Admin page to submit details about someone who needs help. 🌍"
    ];
    return storyResponses[Math.floor(Math.random() * storyResponses.length)];
  }
  
  // Verification questions
  if (msg.includes('verify') || msg.includes('verified') || msg.includes('real')) {
    return "All stories are reviewed by our team. Verified stories have a ✓ badge, meaning they've been confirmed as authentic. 🔍";
  }
  
  // How it works
  if (msg.includes('how') || msg.includes('work') || msg.includes('what')) {
    return "HeartMap connects donors with people in need worldwide. Browse stories on the map, read their situation, and donate directly to help them! 🌍💚";
  }
  
  // Thank you
  if (msg.includes('thank') || msg.includes('thanks')) {
    const thankResponses = [
      "You're welcome! 💚 Feel free to ask if you need anything else.",
      "Happy to help! Together we can make a difference. 🌟",
      "Anytime! Your kindness makes the world better. ✨"
    ];
    return thankResponses[Math.floor(Math.random() * thankResponses.length)];
  }
  
  // Contact/Support
  if (msg.includes('contact') || msg.includes('support') || msg.includes('email')) {
    return "For support, you can reach us at support@heartmap.org or use this chat for quick questions! 📧";
  }

  // Map/Location questions
  if (msg.includes('map') || msg.includes('location') || msg.includes('where')) {
    return "Our interactive map shows stories from around the world! You can see markers for each story and click them to learn more. Stories are from India, Kenya, Bangladesh, Nigeria, Lebanon, Pakistan, Colombia, and Philippines. 🗺️";
  }

  // Payment/Money questions
  if (msg.includes('pay') || msg.includes('payment') || msg.includes('money') || msg.includes('safe')) {
    return "All donations are secure and go directly to help those in need. We support various payment methods and ensure 100% transparency in fund distribution. 🔒💰";
  }

  // Impact/Results questions
  if (msg.includes('impact') || msg.includes('result') || msg.includes('progress')) {
    return "You can see the impact of donations on each story page! We show funding progress, amount raised, and goals. Every donation directly helps families get food, shelter, education, and medical care. 📊";
  }

  // Who/What we help
  if (msg.includes('who') || msg.includes('people') || msg.includes('children')) {
    return "We help vulnerable people worldwide including malnourished children, homeless families, refugees, elderly in poverty, disaster victims, and single mothers. Each story is verified and shows real people needing support. 👨‍👩‍👧‍👦";
  }

  // Urgent/Emergency
  if (msg.includes('urgent') || msg.includes('emergency') || msg.includes('crisis')) {
    return "For urgent cases, check stories marked 'Verified' with the highest needs! The Emergency Relief for Disaster-Affected Families currently needs immediate support. Every minute counts! ⚡";
  }

  // Trust/Legitimacy
  if (msg.includes('trust') || msg.includes('legit') || msg.includes('scam') || msg.includes('fraud')) {
    return "HeartMap is a legitimate platform. All stories are verified by our team before posting. We have a ✓ Verified badge system and provide transparent tracking of all donations. You can trust us! ✅";
  }
  
  // Default responses
  const defaultResponses = [
    "That's a great question! Would you like to know more about donating or submitting stories? 💡",
    "I'm here to help! You can ask me about donations, story submissions, or how HeartMap works. 🌟",
    "Thanks for your message! Feel free to ask about donations, stories, or anything else. 💚",
    "Interesting! I can help you with donations, story verification, or navigating the platform. What would you like to know? 🤔",
    "I'm your HeartMap AI assistant! Ask me about donations, stories, the map, payments, or how to help people in need. 🤖💚"
  ];
  
  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// ==================== SOCKET.IO ====================

io.on('connection', (socket) => {
  console.log('👤 New client connected');
  
  socket.on('sendMessage', async (data) => {
    try {
      if (isMongoDBConnected) {
        const newMessage = new ChatMessage({
          username: data.username,
          message: data.message,
          language: data.language || 'en',
          timestamp: new Date()
        });
        
        const savedMessage = await newMessage.save();
        io.emit('newMessage', savedMessage);
        
        // AI Bot auto-response
        setTimeout(() => {
          const botResponse = generateBotResponse(data.message);
          const botMessage = new ChatMessage({
            username: '🤖 HeartMap Assistant',
            message: botResponse,
            language: data.language || 'en',
            timestamp: new Date()
          });
          botMessage.save().then(saved => {
            io.emit('newMessage', saved);
          });
        }, 2000 + Math.random() * 1000);
      } else {
        // In-memory storage
        const newMessage = {
          _id: String(Date.now()),
          username: data.username,
          message: data.message,
          language: data.language || 'en',
          timestamp: new Date()
        };
        inMemoryChatMessages.push(newMessage);
        io.emit('newMessage', newMessage);
        
        // AI Bot auto-response
        setTimeout(() => {
          const botResponse = generateBotResponse(data.message);
          const botMessage = {
            _id: String(Date.now()),
            username: '🤖 HeartMap Assistant',
            message: botResponse,
            language: data.language || 'en',
            timestamp: new Date()
          };
          inMemoryChatMessages.push(botMessage);
          io.emit('newMessage', botMessage);
        }, 2000 + Math.random() * 1000);
      }
    } catch (error) {
      console.error('Error saving message:', error);
    }
  });
  
  socket.on('disconnect', () => {
    console.log('👤 Client disconnected');
  });
});

// ==================== SERVER START ====================

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 Frontend should connect to: http://localhost:${PORT}`);
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'HeartMap API is running',
    timestamp: new Date()
  });
});

// Mount story-level donations router
try {
  const storyDonationsRouter = require('./routes/storyDonations');
  app.use('/api/stories/:storyId/donations', storyDonationsRouter);
} catch (e) {
  console.warn('Could not mount storyDonations router:', e.message);
}
