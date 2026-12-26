import RequireLogin from "@/features/auth/components/require-login";
import Quote from "@/features/checkout/components/quote";
export default function Page() {
    return (
        <RequireLogin>
            <main className="pt-16 container mx-auto">
                <Quote />
            </main>
        </RequireLogin>
    )
}
