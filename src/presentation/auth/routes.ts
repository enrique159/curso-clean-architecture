import { Router } from 'express'
import { AuthController } from './controllers'
import { AuthDataSourceImpl, AuthRepositoryImpl } from '@/infrastructure'

export class AuthRoutes {
  static get routes(): Router {
    const router = Router()
    const datasource = new AuthDataSourceImpl()
    const authRepository = new AuthRepositoryImpl(datasource)
    const controller = new AuthController(authRepository)

    // Definicion de rutas
    router.post('/signin', controller.signIn)
    router.post('/signup', controller.createUser)

    return router
  }
}
