import { describe, expect, it } from 'vitest'

const sum = (a: number, b: number) => {
    return a + b
}

describe('just for seeing if it works :)', () => {
    it('should 1 + 2 be 3', () => {
        expect(sum(1, 2)).toBe(3)
    })
})