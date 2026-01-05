import { SignUpDto } from '@/domain'
import { Request, Response } from 'express'

export class AuthController {
  constructor() {}

  createUser(req: Request, res: Response) {
    const [error, signUpDto] = SignUpDto.create(req.body)
    if (error) return res.status(400).json({ error })
    res.json(signUpDto)
  }

  signIn(req: Request, res: Response) {
    res.json({ message: 'User signed in' })
  }
}
