export function areParamsEqual(a?: string, b?: string) {
    const paramsA = new URLSearchParams(a)
    const paramsB = new URLSearchParams(b)
    if (paramsA.size !== paramsB.size) return false
    for (const [key, value] of paramsA) {
        if (paramsB.getAll(key).length !== 1) return false
        if (paramsB.get(key) !== value) return false
    }
    return true
}