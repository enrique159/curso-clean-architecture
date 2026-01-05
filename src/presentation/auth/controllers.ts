import { Request, Response } from 'express'

export class AuthController {
  constructor() {}

  createUser(req: Request, res: Response) {
    res.json({ message: 'User created' })
  }

  signIn(req: Request, res: Response) {
    res.json({ message: 'User signed in' })
  }
}
