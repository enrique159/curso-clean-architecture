import { Server } from '@/presentation/server'
import { AppRoutes } from '@/presentation/routes'
import { serverEnv } from '@/config'

async function main() {
  // TODO: await base de datos

  // TODO: inicializar dependencias

  const server = new Server({
    port: serverEnv.port,
    routes: AppRoutes.routes,
  })
  await server.start()
}

main()
