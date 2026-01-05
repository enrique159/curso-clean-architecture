import { Router } from 'express'
import { AuthController } from './controllers'

export class AuthRoutes {
  static get routes(): Router {
    const router = Router()
    const controller = new AuthController()

    // Definicion de rutas
    router.post('/signin', controller.signIn)
    router.post('/signup', controller.createUser)

    return router
  }
}
