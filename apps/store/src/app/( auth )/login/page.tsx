import { ThemeControl } from "@repo/shared"
import LoginForm from "@/features/auth/components/login-form"
export default function LoginPage() {
    return (
        <div className="h-screen flex items-center justify-center">
            {/* form box */}
            <div className="bg-base-100 p-5 shadow-lg rounded-2xl w-80">
                <div className="flex items-center justify-between px-2">
                    <h2 className="font-semibold">Omni Commerce Login</h2>
                    <ThemeControl />
                </div>
                {/* form */}
                <LoginForm />
            </div>
        </div>
    )
}
