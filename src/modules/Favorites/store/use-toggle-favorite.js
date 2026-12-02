import { useMutation, useQueryClient } from "@tanstack/react-query";
import { favoritesService } from "../service/favorites-service.js";
import { queryKeys } from "../../../shared/config/query-keys.js";

export function useToggleFavorite() {
    const queryClient = useQueryClient();

    const invalidate = () => {
        queryClient.invalidateQueries({queryKey: [favoritesService.baseKey]})
        queryClient.invalidateQueries({queryKey: [queryKeys.products]})
    }

    const addMutation = useMutation({
        mutationFn: favoritesService.addToFavorites,
        onSettled: invalidate,
    })

    const removeMutation = useMutation({
        mutationFn: favoritesService.removeFromFavorites,
        onSettled: invalidate,
    })

    const toggleMutation = (isFavorite, id) => {
        if (isFavorite) {
            removeMutation.mutate(id)
        } else {
            addMutation.mutate(id)
        }
    }

    return {
        mutate: toggleMutation,
        isLoading: addMutation.isPending || removeMutation.isPending,
    }
}
