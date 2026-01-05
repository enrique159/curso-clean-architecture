import { AuthDataSource, SignUpDto, UserEntity } from '@/domain'
import { randomUUID } from 'node:crypto'

export class AuthDataSourceImpl implements AuthDataSource {
  createUser(signUpDto: SignUpDto): Promise<UserEntity> {
    const { email, password, name } = signUpDto
    try {
      // TODO: Verificar si el usuario ya existe

      // TODO: Implementar lógica para crear usuario
      const role = 'user' // Por defecto, todos los usuarios son 'user'
      return Promise.resolve(
        new UserEntity(randomUUID(), name, email, password, [role])
      )
    } catch (error) {
      throw error
    }
  }
}
