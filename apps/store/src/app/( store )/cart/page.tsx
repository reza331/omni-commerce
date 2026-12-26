import RequirLogin from "@/features/auth/components/require-login"
import CartContainer from "@/features/cart/components/cart-container"
import CartLoadingContainer from "@/features/cart/components/cart-loading-container"

export default function CartPage() {
    return (
        <main className="pt-16">
            <RequirLogin loadingElem={
                <div className="p-4">
                    <div className={`mb-4 font-semibold flex items-center justify-between px-5 bg-base-200 border-2 border-base-content/5 py-3 z-20 sticky top-15`}>
                        <div className="flex items-center gap-2 skeleton">
                            <span className="invisible">Your shopping cart</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <button 
                                className="btn invisible">
                                Purchase
                            </button>
                        </div>
                    </div>
                    <CartLoadingContainer />
                </div>
            }>
                <CartContainer />
            </RequirLogin>
        </main>
    )
}
