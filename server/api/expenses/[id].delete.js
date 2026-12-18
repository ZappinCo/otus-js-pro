export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id')
  removeExpenseFromStore(id)
  return { ok: true }
})