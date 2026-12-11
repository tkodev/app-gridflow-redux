import { Module } from '@nestjs/common'
import { HealthController } from './health.controller.js'
import { AccountsController } from './accounts.controller.js'
import { SupabaseGuard } from './supabase.guard.js'

@Module({ controllers: [HealthController, AccountsController], providers: [SupabaseGuard] })
export class AppModule {}
