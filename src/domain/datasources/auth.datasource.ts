import { UserEntity } from '../entities'
import { SignUpDto } from '../dto'

export abstract class AuthDataSource {
  abstract createUser(signUpDto: SignUpDto): Promise<UserEntity>
}
