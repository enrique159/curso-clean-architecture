import jwt from 'jsonwebtoken'
import { serverEnv } from '@/config'

export default class JwtAdapter {
  static async generateToken(
    payload: Object,
    duration: string | number = '2h'
  ): Promise<string | null> {
    return new Promise((resolve) => {
      jwt.sign(
        payload,
        serverEnv.jwtSecret,
        { expiresIn: duration as any },
        (err, token) => {
          resolve(err ? null : token!)
        }
      )
    })
  }

  static async validateToken<T>(token: string): Promise<T | null> {
    return new Promise((resolve) => {
      jwt.verify(token, serverEnv.jwtSecret, (err, decoded) => {
        resolve(err ? null : (decoded as T))
      })
    })
  }
}
