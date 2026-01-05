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
    this.app.use(this.routes)
    this.app.listen(this.port, () => {
      console.log(`Server running on port ${this.port}`)
    })
  }
}
