import { AuthDataSource, AuthRepository, SignUpDto, UserEntity } from '@/domain'

export class AuthRepositoryImpl implements AuthRepository {
  constructor(private readonly authDatasource: AuthDataSource) {}
  createUser(signUpDto: SignUpDto): Promise<UserEntity> {
    return this.authDatasource.createUser(signUpDto)
  }
}
