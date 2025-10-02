import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET /api/routes - Get all saved routes (with optional user filter)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    const routes = await prisma.savedRoute.findMany({
      where: userId ? { userId } : undefined,
      include: {
        user: true,
        tripHistory: {
          orderBy: { timestamp: 'desc' },
          take: 5,
        },
        alerts: {
          where: { isRead: false },
          orderBy: { timestamp: 'desc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(routes)
  } catch (error) {
    console.error('Error fetching routes:', error)
    return NextResponse.json(
      { error: 'Failed to fetch routes' },
      { status: 500 }
    )
  }
}

// POST /api/routes - Create a new saved route
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, routeName, origin, destination, preferredModes, notificationsEnabled } = body

    if (!userId || !routeName || !origin || !destination) {
      return NextResponse.json(
        { error: 'User ID, route name, origin, and destination are required' },
        { status: 400 }
      )
    }

    const route = await prisma.savedRoute.create({
      data: {
        userId,
        routeName,
        origin,
        destination,
        preferredModes: JSON.stringify(preferredModes || []),
        notificationsEnabled: notificationsEnabled ?? true,
      },
      include: {
        user: true,
      },
    })

    return NextResponse.json(route, { status: 201 })
  } catch (error) {
    console.error('Error creating route:', error)
    return NextResponse.json(
      { error: 'Failed to create route' },
      { status: 500 }
    )
  }
}

