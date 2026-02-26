export default defineEventHandler(async (event) => {
  const { id, email, name } = await readBody(event)

  const user = await prisma.user.create({
    data: { id, email, name } 
  })

  return user
})