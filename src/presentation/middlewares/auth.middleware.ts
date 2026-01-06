import { UserModel } from '@/data'
import JwtAdapter from '@/shared/utils/jwt'
import { NextFunction, Request, Response } from 'express'

export interface UserToken {
  id: string
  name: string
  email: string
}

export type AuthRequest = Request & { user?: UserToken }

export class AuthMiddleware {
  static validateJWT = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) => {
    const authorization = req.header('Authorization')
    if (!authorization) return res.status(401).json({ error: 'Unauthorized' })
    if (!authorization.startsWith('Bearer '))
      return res.status(401).json({ error: 'Invalid authorization header' })
    const token = authorization.split(' ').at(1) || ''
    if (!token)
      return res.status(401).json({ error: 'Invalid authorization header' })

    try {
      const payload = await JwtAdapter.validateToken<UserToken>(token)
      if (!payload) return res.status(401).json({ error: 'Invalid token' })

      const user = await UserModel.findById(payload.id)
      if (!user) return res.status(401).json({ error: 'Invalid token' })

      req['user'] = user
      next()
    } catch (error) {
      console.log(error)
      return res.status(500).json({ error: 'Internal server error' })
    }
  }
}
