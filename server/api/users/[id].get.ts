export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')

  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'ID tidak valid' })
  }

  const user = await prisma.user.findUnique({
    where: { id },
    select: { role: true }
  })

  return user
})