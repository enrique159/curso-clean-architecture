import { SignInDto, SignUpDto } from '../dto'
import { UserEntity } from '../entities'

export abstract class AuthRepository {
  abstract createUser(signUpDto: SignUpDto): Promise<UserEntity>
  abstract signIn(signInDto: SignInDto): Promise<UserEntity>
}
