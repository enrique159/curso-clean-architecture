import express from 'express'

interface ServerOptions {
  port?: number
  routes?: express.Router
}

export class Server {
  public readonly app = express()
  private readonly port: number
  private readonly routes: express.Router

  constructor(options: ServerOptions) {
    this.port = options.port ?? 3000
    this.routes = options.routes ?? express.Router()
  }

  async start() {
    // Middlewares
    this.app.use(express.json())
    this.app.use(express.urlencoded({ extended: true }))

    // Response wrapper middleware
    this.app.use((_req, res, next) => {
      const originalJson = res.json.bind(res)
      res.json = function (body: any) {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          const response: any = { data: body }
          if (body && typeof body === 'object' && 'meta' in body) {
            response.meta = body.meta
            const { meta, ...dataWithoutMeta } = body
            const keys = Object.keys(dataWithoutMeta)
            response.data =
              keys.length === 1 && keys[0]
                ? dataWithoutMeta[keys[0]]
                : dataWithoutMeta
          }
          return originalJson(response)
        }
        return originalJson(body)
      }
      next()
    })

    this.app.use(this.routes)
    this.app.listen(this.port, () => {
      console.log(`Server running on port ${this.port}`)
    })
  }
}
