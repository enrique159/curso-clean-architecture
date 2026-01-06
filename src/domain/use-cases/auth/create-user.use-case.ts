import { SignUpDto } from '@/domain/dto'
import { CustomError } from '@/domain/errors'
import { AuthRepository } from '@/domain/repositories'
import { UserToken } from '@/presentation/middlewares/auth.middleware'

interface SignUpResponse {
  token: string
  user: {
    id: string
    name: string
    email: string
  }
}

type SignToken = (payload: Object, duration?: string) => Promise<string | null>

export interface CreateUserUseCase {
  execute(signUpDto: SignUpDto): Promise<SignUpResponse>
}

export class CreateUser implements CreateUserUseCase {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly signToken: SignToken
  ) {}
  async execute(signUpDto: SignUpDto): Promise<SignUpResponse> {
    // crear usuario
    const user = await this.authRepository.createUser(signUpDto)

    // Regresar token
    const userToken: UserToken = {
      id: user.id,
      name: user.name,
      email: user.email,
    }
    const token = await this.signToken(userToken, '1d')
    if (!token) {
      throw CustomError.internalServer('Error generating token')
    }

    return {
      token: token || '',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    }
  }
}
