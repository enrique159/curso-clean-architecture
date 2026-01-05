import { SignUpDto } from '../dto'
import { UserEntity } from '../entities'

export abstract class AuthRepository {
  abstract createUser(signUpDto: SignUpDto): Promise<UserEntity>
}
