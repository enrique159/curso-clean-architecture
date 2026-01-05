import { Server } from '@/presentation/server'
import { AppRoutes } from '@/presentation/routes'
import { serverEnv, databaseEnv } from '@/config'
import { MongoDatabase } from './data'

async function main() {
  await MongoDatabase.connect({
    mongoUrl: databaseEnv.mongoUrl,
    dbName: databaseEnv.mongoName,
  })

  // TODO: inicializar dependencias

  const server = new Server({
    port: serverEnv.port,
    routes: AppRoutes.routes,
  })
  await server.start()
}

main()
