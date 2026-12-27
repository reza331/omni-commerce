import RequireLogin from "@/features/auth/components/require-login";
import Payment from "@/features/checkout/components/payment";
import PaymentSkeleton from "@/features/checkout/components/payment-skeleton";

export default function Page() {
  return (
    <main className="pt-16">
      <RequireLogin loadingElem={<PaymentSkeleton />}>
        <Payment />
      </RequireLogin>
    </main>
  )
}
