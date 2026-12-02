import {queryKeys} from '../../../shared/config/query-keys.js'
import {$authApi, $mainApi} from '../../../shared/api/api-instance.js'
import {queryOptions} from '@tanstack/react-query'

export const productService = {
    baseKey: queryKeys.products,

    getAll: async ({ category }, { signal }) => {
        const res = await $authApi.get('/products', {
            params: {
                category,
            },
            signal
        })
        return res.data
    },

    getProductsQueryOptions: ({ category }) => {
        return queryOptions({
            queryKey: [productService.baseKey, { category }],
            queryFn: (meta) => productService.getAll({ category }, meta),
        })
    },

    getById: async (id) => {
        const res = await $mainApi.get(`/products/${id}`)
        return res.data
    }
}

