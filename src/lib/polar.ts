import { Polar } from '@polar-sh/sdk'
import { logger } from '@/lib/logger'

const accessToken = process.env.POLAR_ACCESS_TOKEN

export const polar = new Polar({
    accessToken: accessToken || 'placeholder',
    server: process.env.NODE_ENV === 'production' ? 'production' : 'sandbox',
})
