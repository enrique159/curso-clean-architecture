import { UserEntity } from '../entities'

export abstract class UsersRepository {
  abstract getUsers(): Promise<UserEntity[]>
}
