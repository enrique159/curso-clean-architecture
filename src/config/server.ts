import env from 'env-var'

export const serverEnv = {
  port: env.get('PORT').required().asPortNumber(),
  nodeEnv: env.get('NODE_ENV').required().asString(),
  jwtSecret: env.get('JWT_SECRET').required().asString(),
}
