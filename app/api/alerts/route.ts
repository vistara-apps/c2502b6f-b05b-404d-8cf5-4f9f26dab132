import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET /api/alerts - Get alerts (with optional filters)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const routeId = searchParams.get('routeId')
    const unreadOnly = searchParams.get('unreadOnly') === 'true'

    const alerts = await prisma.alert.findMany({
      where: {
        ...(userId && { userId }),
        ...(routeId && { savedRouteId: routeId }),
        ...(unreadOnly && { isRead: false }),
      },
      include: {
        user: true,
        savedRoute: true,
      },
      orderBy: { timestamp: 'desc' },
    })

    return NextResponse.json(alerts)
  } catch (error) {
    console.error('Error fetching alerts:', error)
    return NextResponse.json(
      { error: 'Failed to fetch alerts' },
      { status: 500 }
    )
  }
}

// POST /api/alerts - Create a new alert
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, savedRouteId, alertType, message, severity } = body

    if (!userId || !alertType || !message) {
      return NextResponse.json(
        { error: 'User ID, alert type, and message are required' },
        { status: 400 }
      )
    }

    const alert = await prisma.alert.create({
      data: {
        userId,
        savedRouteId,
        alertType,
        message,
        severity: severity || 'info',
      },
      include: {
        user: true,
        savedRoute: true,
      },
    })

    return NextResponse.json(alert, { status: 201 })
  } catch (error) {
    console.error('Error creating alert:', error)
    return NextResponse.json(
      { error: 'Failed to create alert' },
      { status: 500 }
    )
  }
}

