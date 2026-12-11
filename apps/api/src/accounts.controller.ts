import { Controller, Get, Req, ServiceUnavailableException, UseGuards } from '@nestjs/common'
import type { PlanningAccount } from '@gridflow/contracts'
import { SupabaseGuard, type AuthenticatedRequest } from './supabase.guard.js'

@Controller('accounts')
@UseGuards(SupabaseGuard)
export class AccountsController {
  @Get()
  async list(@Req() request: AuthenticatedRequest): Promise<PlanningAccount[]> {
    const { data, error } = await request.supabase
      .from('profiles')
      .select('id,username,display_name,grid_ratio')
      .order('created_at')
    if (error) throw new ServiceUnavailableException('Accounts could not be loaded')
    return data as PlanningAccount[]
  }
}
