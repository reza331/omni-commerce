import RequireLogin from "@/features/auth/components/require-login";
import Quote from "@/features/checkout/components/quote";
import QuoteSkeleton from "@/features/checkout/components/quote-skeleton";
export default function Page() {
    return (
        <main className="pt-16 container mx-auto">
            <RequireLogin loadingElem={<div className="p-5"><QuoteSkeleton /></div>}>
                <Quote />
            </RequireLogin>
        </main>
    )
}
