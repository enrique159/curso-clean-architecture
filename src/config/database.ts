import env from 'env-var'

export const databaseEnv = {
  mongoUrl: env.get('MONGO_URL').required().asString(),
  mongoName: env.get('MONGO_DB_NAME').required().asString(),
}
