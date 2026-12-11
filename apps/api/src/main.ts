import 'reflect-metadata'
import 'dotenv/config'
import { NestFactory } from '@nestjs/core'
import { ValidationPipe } from '@nestjs/common'
import helmet from 'helmet'
import { AppModule } from './app.module.js'

async function bootstrap() {
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_ANON_KEY) {
    throw new Error('SUPABASE_URL and SUPABASE_ANON_KEY are required. Run pnpm setup.')
  }
  const app = await NestFactory.create(AppModule)
  app.use(helmet())
  app.enableCors({ origin: (process.env.WEB_ORIGINS ?? 'http://localhost:3100').split(',') })
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }))
  app.enableShutdownHooks()
  await app.listen(Number(process.env.PORT ?? 3101), process.env.HOST ?? '127.0.0.1')
}

bootstrap().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : 'API startup failed')
  process.exitCode = 1
})
