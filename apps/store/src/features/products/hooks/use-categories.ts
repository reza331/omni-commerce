import { useQuery } from "@tanstack/react-query";
import { categoriesApi } from "../services/product.service";
import { CategoriesResponse } from "@repo/shared";

export default function useCategories(serverData?: CategoriesResponse | null) {
    return useQuery({
        queryKey: ['categories'],
        queryFn: ({ signal }) => categoriesApi.getAll(signal),
        staleTime: 1000 * 60 * 30,
        initialData: serverData ? { data: serverData } : undefined
    })
}
