import { UsersRepository } from '@/domain'
import { AuthRequest } from '../middlewares/auth.middleware'
import { Response } from 'express'

export class UsersController {
  constructor(private readonly usersRepository: UsersRepository) {}
  getUsers = (_req: AuthRequest, res: Response) => {
    this.usersRepository
      .getUsers()
      .then((users) => res.json({ users, meta: { count: users.length } }))
      .catch((error) => res.status(500).json({ error }))
  }
}
