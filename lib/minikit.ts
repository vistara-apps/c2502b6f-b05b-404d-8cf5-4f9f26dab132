import { MiniKit } from '@farcaster/miniapp-sdk'

// Initialize MiniKit
export const initMiniKit = () => {
  if (typeof window !== 'undefined') {
    MiniKit.init()
  }
}

// Authentication functions
export const loginWithMiniKit = async () => {
  try {
    const result = await MiniKit.commands.authenticate({
      nonce: Math.random().toString(36).substring(7),
    })

    if (result.finalPayload.status === 'success') {
      const { fid, username, pfpUrl } = result.finalPayload.data.user
      return {
        fid: fid.toString(),
        username,
        avatar: pfpUrl,
        walletAddress: result.finalPayload.data.walletAddress,
      }
    }
    return null
  } catch (error) {
    console.error('MiniKit authentication failed:', error)
    return null
  }
}

// Notification functions
export const sendNotification = async (
  title: string,
  body: string,
  targetFids?: number[]
) => {
  try {
    const result = await MiniKit.commands.sendNotification({
      title,
      body,
      targetFids,
    })
    return result
  } catch (error) {
    console.error('Failed to send notification:', error)
    return null
  }
}

// Payment functions
export const processPayment = async (
  amount: number,
  currency: 'USDC' = 'USDC'
) => {
  try {
    const result = await MiniKit.commands.pay({
      amount,
      currency,
    })

    if (result.finalPayload.status === 'success') {
      return {
        success: true,
        transactionId: result.finalPayload.data.transactionId,
      }
    }
    return { success: false }
  } catch (error) {
    console.error('Payment failed:', error)
    return { success: false, error }
  }
}

// Frame sharing functions
export const shareFrame = async (frameData: any) => {
  try {
    const result = await MiniKit.commands.share({
      type: 'frame',
      data: frameData,
    })
    return result
  } catch (error) {
    console.error('Frame sharing failed:', error)
    return null
  }
}

// Check if MiniKit is available
export const isMiniKitAvailable = () => {
  return typeof window !== 'undefined' && MiniKit.isAvailable()
}

