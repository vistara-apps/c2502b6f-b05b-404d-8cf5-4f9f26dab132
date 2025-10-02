import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET /api/routes/[id] - Get a specific saved route
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const route = await prisma.savedRoute.findUnique({
      where: { id: params.id },
      include: {
        user: true,
        tripHistory: {
          orderBy: { timestamp: 'desc' },
          take: 10,
        },
        alerts: {
          orderBy: { timestamp: 'desc' },
          take: 20,
        },
      },
    })

    if (!route) {
      return NextResponse.json(
        { error: 'Route not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(route)
  } catch (error) {
    console.error('Error fetching route:', error)
    return NextResponse.json(
      { error: 'Failed to fetch route' },
      { status: 500 }
    )
  }
}

// PUT /api/routes/[id] - Update a saved route
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const { routeName, origin, destination, preferredModes, notificationsEnabled } = body

    const route = await prisma.savedRoute.update({
      where: { id: params.id },
      data: {
        ...(routeName !== undefined && { routeName }),
        ...(origin !== undefined && { origin }),
        ...(destination !== undefined && { destination }),
        ...(preferredModes !== undefined && { preferredModes: JSON.stringify(preferredModes) }),
        ...(notificationsEnabled !== undefined && { notificationsEnabled }),
      },
      include: {
        user: true,
      },
    })

    return NextResponse.json(route)
  } catch (error) {
    console.error('Error updating route:', error)
    return NextResponse.json(
      { error: 'Failed to update route' },
      { status: 500 }
    )
  }
}

// DELETE /api/routes/[id] - Delete a saved route
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.savedRoute.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ message: 'Route deleted successfully' })
  } catch (error) {
    console.error('Error deleting route:', error)
    return NextResponse.json(
      { error: 'Failed to delete route' },
      { status: 500 }
    )
  }
}

