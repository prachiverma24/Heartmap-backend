# HeartMap Backend API

Express.js + MongoDB backend for HeartMap application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment:
```bash
cp .env.example .env
# Edit .env with your MongoDB URI
```

3. Start server:
```bash
npm start
```

## API Endpoints

### Stories
- `GET /api/stories` - Get all stories
- `GET /api/stories/:id` - Get story by ID
- `POST /api/stories` - Create new story
- `PUT /api/stories/:id` - Update story

### Donations
- `POST /api/donate` - Make a donation
- `GET /api/donations/:storyId` - Get donations

### Chat
- `GET /api/chat` - Get messages
- `POST /api/chat` - Post message

### Health
- `GET /api/health` - Server health check

## MongoDB Models

### Story
- title, description, fullStory
- location (lat, lng, address)
- media, verified, totalDonations, goalAmount

### Donation
- storyId, donorName, email, amount, message

### ChatMessage
- username, message, language, timestamp

## Socket.io Events

- `connection` - Client connected
- `sendMessage` - Send new message
- `newMessage` - Broadcast message
- `disconnect` - Client disconnected
