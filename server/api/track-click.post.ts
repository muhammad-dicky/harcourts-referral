export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { userId } = body
  
  const ipAddress = getRequestHeader(event, 'x-forwarded-for') || event.node.req.socket.remoteAddress || 'unknown'

  if (!userId) throw createError({ statusCode: 400, statusMessage: 'User ID missing' })

  const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000)
  const existingClick = await prisma.click.findFirst({
    where: { userId, ipAddress, createdAt: { gte: twentyFourHoursAgo } }
  })

  if (existingClick) return { status: 'ignored', message: 'Click recorded' }

  const click = await prisma.click.create({
    data: { userId, ipAddress }
  })

  return { status: 'success', data: click }
})