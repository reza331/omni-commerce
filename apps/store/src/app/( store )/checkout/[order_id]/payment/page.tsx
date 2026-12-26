import RequireLogin from "@/features/auth/components/require-login";
import Payment from "@/features/checkout/components/payment";

export default function Page() {
  return (
    <RequireLogin>
      <main className="pt-16">
        <Payment />
      </main>
    </RequireLogin>
  )
}
