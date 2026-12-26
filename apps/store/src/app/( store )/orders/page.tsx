import RequireLogin from "@/features/auth/components/require-login";
import OrderLoadingSkeleton from "@/features/orders/components/order-loading-skeleton";
import OrdersContainer from "@/features/orders/components/orders-container";

export default function OrderPage() {
    return (
        <main className="pt-16">
            <RequireLogin loadingElem={<OrderLoadingSkeleton />}>
                <OrdersContainer />
            </RequireLogin>
        </main>
    )
}
