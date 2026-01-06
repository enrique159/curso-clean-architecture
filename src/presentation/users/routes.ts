import { Router } from 'express'
import { UsersController } from './controllers'
import { UsersDataSourceImpl, UsersRepositoryImpl } from '@/infrastructure'

export class UsersRoutes {
  static get routes(): Router {
    const router = Router()
    const datasource = new UsersDataSourceImpl()
    const usersRepository = new UsersRepositoryImpl(datasource)
    const controller = new UsersController(usersRepository)

    // Definicion de rutas
    router.get('/', controller.getUsers)

    return router
  }
}
