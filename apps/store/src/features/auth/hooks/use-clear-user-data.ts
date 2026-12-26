import { useQueryClient } from "@tanstack/react-query"
export default function useClearUserData() {
    const qc = useQueryClient()
    const clear = async () => {
        await qc.cancelQueries()
        qc.setQueryData(['me'], { data: null })
        qc.setQueryData(['cart'], { data: null })
        qc.setQueryData(['wallet'], { data: null })
        qc.removeQueries({queryKey:['orders']})
    }
    return { clear }
}
