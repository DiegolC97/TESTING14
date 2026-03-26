import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Start seeding...')

  // Create sample users
  const user1 = await prisma.user.create({
    data: {
      email: 'john.doe@example.com',
      name: 'John Doe',
    },
  })

  const user2 = await prisma.user.create({
    data: {
      email: 'jane.smith@example.com',
      name: 'Jane Smith',
    },
  })

  // Create sample work histories
  await prisma.workHistory.createMany({
    data: [
      {
        company: 'Tech Corp',
        position: 'Frontend Developer',
        startDate: new Date('2022-01-01'),
        endDate: new Date('2023-06-30'),
        description:
          'Developed React applications and improved user experience.',
        userId: user1.id,
      },
      {
        company: 'Startup Inc',
        position: 'Full Stack Developer',
        startDate: new Date('2023-07-01'),
        description:
          'Building scalable web applications with Next.js and Node.js.',
        userId: user1.id,
      },
      {
        company: 'Design Agency',
        position: 'UI/UX Designer',
        startDate: new Date('2021-03-01'),
        endDate: new Date('2022-12-31'),
        description:
          'Created user interfaces and improved user experience for web applications.',
        userId: user2.id,
      },
    ],
  })

  // Create sample projects
  await prisma.project.createMany({
    data: [
      {
        name: 'E-commerce Platform',
        description: 'A full-featured e-commerce platform built with Next.js',
        url: 'https://example-ecommerce.com',
        status: 'completed',
      },
      {
        name: 'Task Management App',
        description: 'A collaborative task management application',
        url: 'https://taskapp.example.com',
        status: 'active',
      },
      {
        name: 'Portfolio Website',
        description: 'Personal portfolio website showcasing work and projects',
        status: 'active',
      },
    ],
  })

  console.log('Seeding finished.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async e => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
