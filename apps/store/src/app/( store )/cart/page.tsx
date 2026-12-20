import RequirLogin from "@/features/auth/components/require-login"
import CartContainer from "@/features/cart/components/cart-container"

export default function CartPage() {
    return (
        <RequirLogin>
            <main className="pt-16">
                <CartContainer />
            </main>
        </RequirLogin>
    )
}
