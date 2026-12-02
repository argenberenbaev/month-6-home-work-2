import {queryKeys} from '../../../shared/config/query-keys.js'
import {queryOptions} from '@tanstack/react-query'
import {$mainApi} from '../../../shared/api/api-instance.js'


export const categoryService = {
    baseKey: queryKeys.categories,

    getAll: async () => {
        const res = await $mainApi.get('/categories')
        return res.data?.data
    },

    getCategoriesQueryOptions: () => {
        return queryOptions({
            queryKey: [categoryService.baseKey],
            queryFn: categoryService.getAll,
        })
    },
}