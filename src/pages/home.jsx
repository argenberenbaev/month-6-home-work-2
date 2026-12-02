import {Filters, ProductCard, useProducts} from '../modules/Products'
import {FavoriteButton} from '../modules/Favorites'

export function HomePage() {
    const { data } = useProducts()

    return (
        <>
            <Filters />

            <div className="grid grid-cols-4 gap-4 mt-4">
                {data?.data?.map(product => (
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
