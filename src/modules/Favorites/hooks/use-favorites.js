import {useQuery} from '@tanstack/react-query'
import {favoritesService} from '../service/favorites-service.js'

export function useFavorites() {
    return useQuery({
        ...favoritesService.getFavoritesQueryOptions(),
    })
}
