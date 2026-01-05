import { AuthRepository, SignUpDto } from '@/domain'
import { Request, Response } from 'express'

export class AuthController {
  constructor(private readonly authRepository: AuthRepository) {}

  createUser = (req: Request, res: Response) => {
    const [error, signUpDto] = SignUpDto.create(req.body)
    if (error) return res.status(400).json({ error })

    this.authRepository
      .createUser(signUpDto!)
      .then((user) => res.json(user))
      .catch((error) => res.status(400).json(error))
  }

  signIn = (req: Request, res: Response) => {
    res.json({ message: 'User signed in' })
  }
}
