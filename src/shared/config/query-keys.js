// Общие ключи кэша React Query.
// Лежат в shared, чтобы модули могли инвалидировать данные друг друга,
// не импортируя друг друга напрямую.
export const queryKeys = {
    products: 'products',
    favorites: 'favorites',
    categories: 'categories',
}
