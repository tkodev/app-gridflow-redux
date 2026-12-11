function GET() {
  return Response.json({ service: 'web', status: 'ok', version: '0.1.0' })
}

export { GET }
