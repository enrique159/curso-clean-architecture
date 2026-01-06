import { UserEntity } from '../entities'
import { SignInDto, SignUpDto } from '../dto'

export abstract class AuthDataSource {
  abstract createUser(signUpDto: SignUpDto): Promise<UserEntity>
  abstract signIn(signInDto: SignInDto): Promise<UserEntity>
}
