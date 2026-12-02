import {useQuery} from '@tanstack/react-query'
import {productService} from '../service/product-service.js'
import {useFilterStore} from '../store/filter-store.js'

export function useProducts() {
    const category = useFilterStore((state) => state.filter.category)

    return useQuery({
        ...productService.getProductsQueryOptions({ category }),
    })
}
