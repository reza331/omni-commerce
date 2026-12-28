import NotFoundSvg from "@/shared/components/not-found-svg";

export default function NotFound() {
    return (
        <div className="w-dvw h-dvh pt-16">
            <div className="h-[80%] w-full flex items-center justify-center flex-col">
                <NotFoundSvg className="w-full" />
                <div className="font-semibold px-5">The page you are looking for does not exist!</div>
            </div>
        </div>
    )
}
