import { UserModel } from '@/data'
import { AuthDataSource, CustomError, SignUpDto, UserEntity } from '@/domain'
import { BcryptAdapter } from '@/shared/utils'

export class AuthDataSourceImpl implements AuthDataSource {
  async createUser(signUpDto: SignUpDto): Promise<UserEntity> {
    const { email, password, name } = signUpDto
    try {
      // Verificar si el usuario ya existe
      const exists = await UserModel.findOne({ email })
      if (exists) throw CustomError.badRequest('User already exists')

      // Hashear la contraseña
      const hashedPassword = BcryptAdapter.hash(password)

      const user = await UserModel.create({
        name,
        email,
        password: hashedPassword,
      })
      await user.save()

      // TODO: Mapear la respuesta a UserEntity
      return new UserEntity(
        user.id,
        user.name,
        user.email,
        user.password,
        user.roles
      )
    } catch (error) {
      throw error
    }
  }
}
