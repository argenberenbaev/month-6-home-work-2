import {Heart} from 'lucide-react'
import {useToggleFavorite} from '../store/use-toggle-favorite.js'

export function FavoriteButton({ productId, isFavorite }) {
    const { mutate } = useToggleFavorite()

    return (
        <Heart
            className="text-red-500 cursor-pointer"
            color={isFavorite ? 'red' : 'gray'}
            onClick={() => mutate(isFavorite, productId)}
        />
    )
}
