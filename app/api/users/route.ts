import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import type { User } from '@/lib/types'

// GET /api/users - Get all users (for admin purposes)
export async function GET() {
  try {
    const users = await prisma.user.findMany({
      include: {
        savedRoutes: true,
        tripHistory: true,
        alerts: true,
      },
    })
    return NextResponse.json(users)
  } catch (error) {
    console.error('Error fetching users:', error)
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    )
  }
}

// POST /api/users - Create a new user
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { fid, walletAddress, username, avatar, preferences } = body

    if (!fid || !walletAddress) {
      return NextResponse.json(
        { error: 'FID and wallet address are required' },
        { status: 400 }
      )
    }

    // Check if user already exists
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { fid },
          { walletAddress }
        ]
      }
    })

    if (existingUser) {
      return NextResponse.json(existingUser)
    }

    const user = await prisma.user.create({
      data: {
        fid,
        walletAddress,
        username,
        avatar,
        preferences: JSON.stringify(preferences || {}),
      },
    })

    return NextResponse.json(user, { status: 201 })
  } catch (error) {
    console.error('Error creating user:', error)
    return NextResponse.json(
      { error: 'Failed to create user' },
      { status: 500 }
    )
  }
}

