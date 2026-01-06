import { UserModel } from '@/data'
import { UserEntity, UsersDataSource } from '@/domain'
import { UserMapper } from '@/infrastructure'

export class UsersDataSourceImpl implements UsersDataSource {
  getUsers(): Promise<UserEntity[]> {
    return UserModel.find().then((users) =>
      users.map((user) => UserMapper.userEntityFromObject(user))
    )
  }
}
