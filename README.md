# AI Vibe Coding Website Builder

A modern Next.js 15 application with React 19 for AI-powered website building.

## Foundation Setup Complete ✅

This project has been successfully migrated from a Vite + Express setup to a modern Next.js 15 foundation with the following stack:

### Core Technologies
- **Next.js 15** with App Router
- **React 19** (Release Candidate)
- **TypeScript** for type safety
- **Tailwind CSS v4** with plugins
- **shadcn/ui** component library

### Database & API
- **Prisma** ORM with PostgreSQL support
- **tRPC** for end-to-end typesafe APIs
- **TanStack Query** for client state management

### Background Jobs
- **Inngest** for reliable background job processing

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/
│   │   ├── trpc/[trpc]/   # tRPC API endpoint
│   │   └── inngest/       # Inngest webhook endpoint
│   ├── globals.css        # Global styles with Tailwind
│   ├── layout.tsx         # Root layout with providers
│   └── page.tsx           # Homepage
├── components/
│   └── providers/         # React context providers
├── lib/
│   ├── prisma.ts         # Prisma client configuration
│   ├── inngest.ts        # Inngest client setup
│   ├── trpc.ts           # tRPC client setup
│   └── utils.ts          # Utility functions
├── server/
│   ├── api/              # tRPC server setup
│   └── jobs/             # Background job definitions
└── types/                # TypeScript type definitions
```

## Database Schema

The Prisma schema includes:

- **User** - User accounts with email and name
- **Project** - Website projects linked to users
- **Message** - Chat messages for AI interactions

## API Endpoints

### tRPC Procedures
- `hello` - Test procedure with greeting
- `getUsers` - Fetch all users
- `createUser` - Create new user
- `triggerHelloJob` - Trigger background job
- `triggerWebsiteGeneration` - Trigger website generation job

### Background Jobs
- `hello-world` - Simple test job
- `process-website-generation` - Website generation pipeline

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL database (Neon recommended)

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd saasproject
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env
# Update DATABASE_URL with your PostgreSQL connection string
```

4. Generate Prisma client (when database is available)
```bash
npm run db:generate
```

5. Push database schema
```bash
npm run db:push
```

### Development

Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run check` - TypeScript type checking
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema to database
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Prisma Studio

## Features Implemented

### ✅ Step 1: Project Setup
- Next.js 15 with React 19 and Tailwind v4
- TypeScript configuration
- App Router with src/ directory structure
- shadcn/ui component library setup
- Tailwind CSS with typography and forms plugins

### ✅ Step 2: Database Setup
- Prisma ORM configuration
- PostgreSQL schema with User, Project, Message models
- Database connection setup for Neon
- Migration structure prepared

### ✅ Step 3: tRPC Setup
- Full tRPC integration with Prisma context
- API routes under `/api/trpc`
- Test procedures and mutations
- Client-side React Query integration
- Provider wrapper for app-wide access

### ✅ Step 4: Background Jobs
- Inngest configuration and setup
- Test jobs and website generation pipeline
- API route at `/api/inngest`
- Integration with tRPC for job triggering

## Environment Variables

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/dbname"

# Add these when deploying:
# INNGEST_SIGNING_KEY="your-inngest-signing-key"
# INNGEST_EVENT_KEY="your-inngest-event-key"
```

## Deployment

The application is ready for deployment on:
- Vercel (recommended for Next.js)
- Netlify
- Railway
- Any Node.js hosting platform

### Database Setup
Configure your Neon PostgreSQL database and update the `DATABASE_URL` environment variable.

### Background Jobs
Set up Inngest account and configure the webhook URL to point to your deployed `/api/inngest` endpoint.

## Next Steps

This foundation is ready for implementing AI features:

1. **AI Integration** - Add OpenAI/Anthropic APIs for content generation
2. **User Authentication** - Implement auth with NextAuth.js or similar
3. **File Management** - Add file upload and storage capabilities
4. **Real-time Features** - WebSocket integration for live updates
5. **Payment Integration** - Stripe setup for subscription management

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.