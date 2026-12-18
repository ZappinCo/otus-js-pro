export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id')
  const expense = getAllExpenses().find(e => e.id === id)

  if (!expense) {
    throw createError({ statusCode: 404, statusMessage: 'Расход не найден' })
  }

  return expense
})