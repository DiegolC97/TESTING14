# Testing Work History

A modern web application built with Next.js, TypeScript, PostgreSQL, and Prisma for managing and showcasing work history and projects.

## Features

- 🚀 **Next.js 14** with App Router
- 🔷 **TypeScript** for type safety
- 🐘 **PostgreSQL** database
- 🔧 **Prisma** ORM for database management
- 🎨 **Tailwind CSS** for styling
- 📱 **Responsive design**
- 🔍 **SEO optimized**
- 📊 **Work history tracking**
- 💼 **Project portfolio**

## Tech Stack

- **Frontend**: Next.js, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Node.js
- **Database**: PostgreSQL with Prisma ORM
- **Development**: ESLint, Prettier, TypeScript
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18.0 or later
- PostgreSQL database
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd testing-work-history
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Update the `.env` file with your database credentials:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/testing_work_history?schema=public"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-here"
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma client
   npm run db:generate
   
   # Run database migrations
   npm run db:migrate
   
   # Seed the database with sample data
   npm run db:seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

The application uses the following main entities:

- **User**: User profiles and authentication
- **WorkHistory**: Professional work experience records
- **Project**: Portfolio projects and side work

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run type-check` - Run TypeScript type checking
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run db:generate` - Generate Prisma client
- `npm run db:migrate` - Run database migrations
- `npm run db:push` - Push database schema
- `npm run db:seed` - Seed database with sample data
- `npm run db:studio` - Open Prisma Studio
- `npm run db:reset` - Reset database

## Project Structure

```
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Database seeding
├── src/
│   ├── app/                   # Next.js app directory
│   │   ├── api/              # API routes
│   │   ├── work-history/     # Work history pages
│   │   ├── projects/         # Projects pages
│   │   ├── layout.tsx        # Root layout
│   │   ├── page.tsx          # Home page
│   │   └── globals.css       # Global styles
│   ├── components/           # React components
│   ├── lib/                  # Utility libraries
│   ├── types/                # TypeScript types
│   └── utils/                # Helper functions
├── public/                   # Static assets
├── .env.example              # Environment variables template
├── tailwind.config.ts        # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies and scripts
```

## API Routes

- `GET /api/work-history` - Get all work history records
- `POST /api/work-history` - Create a new work history record
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create a new project

## Deployment

The application is ready for deployment on Vercel:

1. Push your code to a Git repository
2. Connect your repository to Vercel
3. Set up environment variables in Vercel dashboard
4. Deploy!

For other platforms, build the application with `npm run build` and deploy the `.next` folder.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, please open an issue in the GitHub repository or contact the maintainers.