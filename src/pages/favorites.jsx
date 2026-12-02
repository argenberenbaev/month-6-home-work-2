import {Navigate} from 'react-router-dom'
import {useSession} from '../modules/Auth'
import {ProductCard} from '../modules/Products'
import {FavoriteButton, useFavorites} from '../modules/Favorites'

export function FavoritesPage() {
    const { data, refetch } = useFavorites()

    const isAuthenticated = useSession(state => state.isAuthenticated)

    if (!isAuthenticated) {
        return <Navigate to='/auth' replace />
    }

    return (
        <>
            <h1>FavoritesPage</h1>
            <button onClick={refetch}>Refetch</button>

            <div className="grid grid-cols-4 gap-4 mt-4">
                {data?.map(product => (
                    <ProductCard
                        key={product._id}
                        product={product}
                        actions={<FavoriteButton productId={product._id} isFavorite={product.isFavorite} />}
                    />
                ))}
            </div>
        </>
    )
}
