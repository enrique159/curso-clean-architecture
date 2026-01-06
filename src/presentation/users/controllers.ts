import { UsersRepository } from '@/domain'
import { Request, Response } from 'express'

export class UsersController {
  constructor(private readonly usersRepository: UsersRepository) {}
  getUsers = (_req: Request, res: Response) => {
    this.usersRepository
      .getUsers()
      .then((users) => res.json(users))
      .catch((error) => res.status(500).json({ error }))
  }
}
