import { UserEntity } from '../entities'

export abstract class UsersDataSource {
  abstract getUsers(): Promise<UserEntity[]>
}
