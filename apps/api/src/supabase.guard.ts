import { Injectable, UnauthorizedException, type CanActivate, type ExecutionContext } from '@nestjs/common'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import type { Request } from 'express'

export type AuthenticatedRequest = Request & { supabase: SupabaseClient }

@Injectable()
export class SupabaseGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>()
    const header = request.headers.authorization
    if (!header?.startsWith('Bearer ') || !header.slice(7).trim()) {
      throw new UnauthorizedException('A valid session is required')
    }
    const client = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { Authorization: header } }
    })
    const { data, error } = await client.auth.getUser(header.slice(7))
    if (error || !data.user) throw new UnauthorizedException('Session expired or invalid')
    request.supabase = client
    return true
  }
}
