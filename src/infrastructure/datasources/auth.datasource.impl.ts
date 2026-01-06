import { UserModel } from '@/data'
import {
  AuthDataSource,
  CustomError,
  SignInDto,
  SignUpDto,
  UserEntity,
} from '@/domain'
import { BcryptAdapter } from '@/shared/utils'
import { UserMapper } from '@/infrastructure'

type HashFunction = (password: string) => string
type CompareFunction = (password: string, hashedPassword: string) => boolean

export class AuthDataSourceImpl implements AuthDataSource {
  constructor(
    private readonly hashPassword: HashFunction = BcryptAdapter.hash,
    private readonly comparePassword: CompareFunction = BcryptAdapter.compare
  ) {}

  async createUser(signUpDto: SignUpDto): Promise<UserEntity> {
    const { email, password, name } = signUpDto
    try {
      // Verificar si el usuario ya existe
      const exists = await UserModel.findOne({ email })
      if (exists) throw CustomError.badRequest('User already exists')

      // Hashear la contraseña
      const hashedPassword = this.hashPassword(password)

      const user = await UserModel.create({
        name,
        email,
        password: hashedPassword,
      })
      await user.save()

      return UserMapper.userEntityFromObject(user)
    } catch (error) {
      throw CustomError.internalServer('Error creating user')
    }
  }

  async signIn(signInDto: SignInDto): Promise<UserEntity> {
    const { email, password } = signInDto
    try {
      // Verificar si el usuario existe
      const user = await UserModel.findOne({ email })
      if (!user) throw CustomError.badRequest('User not found')

      // Verificar la contraseña
      const isPasswordValid = this.comparePassword(password, user.password)
      if (!isPasswordValid) throw CustomError.badRequest('Invalid password')

      return UserMapper.userEntityFromObject(user)
    } catch (error) {
      throw CustomError.internalServer('Error signing in')
    }
  }
}
