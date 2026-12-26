export interface WalletResponse {
    data: {
        id: string,
        tenantId: string,
        userId: string,
        balance: number
    }
}