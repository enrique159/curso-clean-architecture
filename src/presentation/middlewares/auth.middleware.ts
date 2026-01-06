import JwtAdapter from '@/shared/utils/jwt'
import { NextFunction, Request, Response } from 'express'

interface UserToken {
  id: string
  name: string
  email: string
}

export class AuthMiddleware {
  static validateJWT = async (
    req: Request & { user?: UserToken },
    res: Response,
    next: NextFunction
  ) => {
    const authorization = req.header('Authorization')
    if (!authorization) {
      return res.status(401).json({ error: 'Unauthorized' })
    }
    if (!authorization.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Invalid authorization header' })
    }
    const token = authorization.split(' ').at(1) || ''
    if (!token) {
      return res.status(401).json({ error: 'Invalid authorization header' })
    }

    try {
      const payload = await JwtAdapter.validateToken<UserToken>(token)
      if (!payload) {
        return res.status(401).json({ error: 'Invalid token' })
      }
      req['user'] = payload
      next()
    } catch (error) {
      console.log(error)
      return res.status(500).json({ error: 'Internal server error' })
    }
  }
}
