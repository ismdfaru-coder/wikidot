# ChatEdu - Wikipedia AI Assistant

## Overview
ChatEdu is a ChatGPT-style conversational interface powered by Wikipedia. Users can ask questions and receive information from Wikipedia articles in a clean, conversational format.

**Current State**: Fully functional MVP with Wikipedia API integration and message persistence.

## Recent Changes (November 7, 2025)
- Implemented Wikipedia API authentication using OAuth2 client credentials flow
- Created chat interface with real-time Wikipedia search functionality
- Added message persistence using in-memory storage
- Implemented frontend with React, TanStack Query, and Shadcn UI components
- Added proper error handling and validation using Zod schemas

## Project Architecture

### Technology Stack
- **Frontend**: React, TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: Express.js, TypeScript
- **Storage**: In-memory storage (MemStorage)
- **API Integration**: Wikipedia API (Wikimedia REST API)
- **State Management**: TanStack Query (React Query)

### Key Features
1. **Wikipedia Search**: Real-time search of Wikipedia articles via Wikimedia API
2. **Chat Interface**: ChatGPT-inspired UI with message bubbles and typing indicators
3. **Message Persistence**: Conversation history stored in memory
4. **OAuth2 Authentication**: Secure Wikipedia API access with token caching
5. **Error Handling**: Graceful error messages and validation

### File Structure
```
client/
  src/
    components/
      ChatHeader.tsx - App header with new chat button
      EmptyState.tsx - Welcome screen with suggestion prompts
      MessageBubble.tsx - Individual message display
      TypingIndicator.tsx - Loading animation
      ChatInput.tsx - Message input with auto-expand
      ChatFooter.tsx - Footer with attribution
    pages/
      Chat.tsx - Main chat page with API integration
      
server/
  routes.ts - API endpoints for Wikipedia search and message CRUD
  storage.ts - In-memory message storage implementation
  
shared/
  schema.ts - Shared TypeScript types and Zod schemas
```

### API Endpoints
- `GET /api/messages` - Retrieve all messages
- `POST /api/messages` - Save a new message
- `DELETE /api/messages` - Clear all messages (new chat)
- `POST /api/search` - Search Wikipedia and return formatted content
- `GET /api/featured` - Get today's featured Wikipedia article

### Environment Variables
- `WIKIPEDIA_CLIENT_SECRET` - Required for Wikipedia API authentication
- `SESSION_SECRET` - Session management secret

### Wikipedia API Integration
- **Authentication**: OAuth2 client credentials flow
- **Client ID**: 2cf09ba716cae4f52f371a88290622ed
- **Token Caching**: Access tokens cached for 3.5 hours
- **Search**: Uses Wikipedia API action=query with srsearch
- **Content**: Extracts article text and formats for chat display

## User Preferences
- Clean, minimalist ChatGPT-style interface
- Generous whitespace and optimal readability
- Wikipedia as primary information source
- Conversational UX with smooth interactions

## Development
- Run `npm run dev` to start the development server
- Frontend: React SPA with Vite
- Backend: Express server on port 5000
- Hot reload enabled for both frontend and backend
