import 'reflect-metadata'
import 'dotenv/config'
import { Controller, Get, Module } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import type { HealthResponse } from '@gridflow/contracts'

@Controller('health')
class HealthController {
  @Get()
  health(): HealthResponse {
    return { service: 'worker', status: 'ok', version: '0.1.0' }
  }
}

@Module({ controllers: [HealthController] })
class WorkerModule {}

async function bootstrap() {
  const app = await NestFactory.create(WorkerModule)
  app.enableShutdownHooks()
  await app.listen(Number(process.env.PORT ?? 3102), process.env.HOST ?? '127.0.0.1')
  console.info('Worker foundation ready. Publishing dispatch is not implemented yet.')
}

bootstrap().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : 'Worker startup failed')
  process.exitCode = 1
})
