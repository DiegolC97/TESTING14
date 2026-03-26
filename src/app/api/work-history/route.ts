import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const workHistories = await prisma.workHistory.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        startDate: 'desc',
      },
    })

    return NextResponse.json(workHistories)
  } catch (error) {
    console.error('Error fetching work histories:', error)
    return NextResponse.json(
      { error: 'Failed to fetch work histories' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { company, position, startDate, endDate, description, userId } = body

    const workHistory = await prisma.workHistory.create({
      data: {
        company,
        position,
        startDate: new Date(startDate),
        endDate: endDate ? new Date(endDate) : null,
        description,
        userId,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    })

    return NextResponse.json(workHistory, { status: 201 })
  } catch (error) {
    console.error('Error creating work history:', error)
    return NextResponse.json(
      { error: 'Failed to create work history' },
      { status: 500 }
    )
  }
}
