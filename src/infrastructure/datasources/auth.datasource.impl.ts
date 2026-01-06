import { UserModel } from '@/data'
import { AuthDataSource, CustomError, SignUpDto, UserEntity } from '@/domain'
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
      throw error
    }
  }
}
