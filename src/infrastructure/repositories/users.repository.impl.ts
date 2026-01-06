import { UserEntity, UsersDataSource, UsersRepository } from '@/domain'

export class UsersRepositoryImpl implements UsersRepository {
  constructor(private readonly usersDatasource: UsersDataSource) {}

  getUsers(): Promise<UserEntity[]> {
    return this.usersDatasource.getUsers()
  }
}
