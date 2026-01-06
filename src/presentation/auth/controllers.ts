import {
  AuthRepository,
  CustomError,
  SignInDto,
  SignUpDto,
  CreateUser,
  SignIn,
} from '@/domain'
import { UserToken } from '../middlewares/auth.middleware'
import JwtAdapter from '@/shared/utils/jwt'
import { Request, Response } from 'express'

export class AuthController {
  constructor(private readonly authRepository: AuthRepository) {}

  private handleError = (error: unknown, res: Response) => {
    if (error instanceof CustomError) {
      return res.status(error.statusCode).json({ error: error.message })
    }
    console.error(error)
    return res.status(500).json({ error: 'Internal server error' })
  }

  createUser = (req: Request, res: Response) => {
    const [error, signUpDto] = SignUpDto.create(req.body)
    if (error) return res.status(400).json({ error })

    new CreateUser(this.authRepository, JwtAdapter.generateToken)
      .execute(signUpDto!)
      .then((result) => res.json(result))
      .catch((error) => this.handleError(error, res))
  }

  signIn = (req: Request, res: Response) => {
    const [error, signInDto] = SignInDto.create(req.body)
    if (error) return res.status(400).json({ error })

    new SignIn(this.authRepository, JwtAdapter.generateToken)
      .execute(signInDto!)
      .then((result) => res.json(result))
      .catch((error) => this.handleError(error, res))
  }
}
