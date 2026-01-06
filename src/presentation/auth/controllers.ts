import { AuthRepository, CustomError, SignInDto, SignUpDto } from '@/domain'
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

    this.authRepository
      .createUser(signUpDto!)
      .then(async (user) => {
        const token = await JwtAdapter.generateToken({
          id: user.id,
          email: user.email,
          role: user.roles,
        })
        res.json({
          user,
          token,
        })
      })
      .catch((error) => this.handleError(error, res))
  }

  signIn = (req: Request, res: Response) => {
    const [error, signInDto] = SignInDto.create(req.body)
    if (error) return res.status(400).json({ error })

    this.authRepository
      .signIn(signInDto!)
      .then(async (user) => {
        const token = await JwtAdapter.generateToken({
          id: user.id,
          email: user.email,
          role: user.roles,
        })
        res.json({
          user,
          token,
        })
      })
      .catch((error) => this.handleError(error, res))
  }
}
