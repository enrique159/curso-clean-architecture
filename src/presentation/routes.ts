import { Router } from 'express'
import { AuthRoutes } from './auth/routes'

export class AppRoutes {
  static get routes(): Router {
    const router = Router()

    router.get('/', (_, res) => {
      res.json({
        description: 'API Curso Clean Architecture',
        version: '1.0.0',
      })
    })
    // Definicion de rutas
    router.use('/api/auth', AuthRoutes.routes)

    return router
  }
}
