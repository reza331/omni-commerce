import { useQueryClient } from "@tanstack/react-query"

export default function useGetUserData() {

    const qc = useQueryClient()

    const getData = async () => {
        // me
        qc.removeQueries({ queryKey: ['me'] })
        await qc.invalidateQueries({ queryKey: ['me'] })
        // cart 
        qc.removeQueries({ queryKey: ['cart'] })
        await qc.invalidateQueries({ queryKey: ['cart'] })
        // wallet
        qc.removeQueries({ queryKey: ['wallet'] })
        await qc.invalidateQueries({ queryKey: ['wallet'] })
        // orders
        qc.removeQueries({ queryKey: ['orders'] })
        await qc.invalidateQueries({ queryKey: ['orders'] })
    }

    return { getData }
}
