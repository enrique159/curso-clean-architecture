import { CustomError, UserEntity } from '@/domain'

export class UserMapper {
  static userEntityFromObject(object: { [key: string]: any }) {
    const { id, _id, name, email, password, roles } = object
    if (!id && !_id) throw CustomError.badRequest('ID is required')
    if (!name) throw CustomError.badRequest('Name is required')
    if (!email) throw CustomError.badRequest('Email is required')
    if (!password) throw CustomError.badRequest('Password is required')
    if (!roles) throw CustomError.badRequest('Roles are required')

    return new UserEntity(id || _id, name, email, password, roles)
  }
}
