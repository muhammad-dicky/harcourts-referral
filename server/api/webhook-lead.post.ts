export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { name, email, phone, propertyUrl, refId } = body

  if (!refId) return { status: 'ignored', message: 'No referral ID' }

  const lead = await prisma.lead.create({
    data: { name, email, phone, propertyUrl, userId: refId, status: 'PENDING' }
  })

  return { status: 'success', data: lead }
})