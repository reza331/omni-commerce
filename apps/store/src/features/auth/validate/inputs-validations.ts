import type { AuthLogin } from "@repo/shared";
import type { RegisterOptions } from "react-hook-form";

export const emailRegisterOptions: RegisterOptions<AuthLogin, 'email'> = {
    required: 'Email is required',
    pattern: {
        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        message: 'Invalid email address'
    },
    maxLength: {
        value: 254,
        message: 'Email is too long'
    }
}

export const passwordRegisterOptions: RegisterOptions<AuthLogin, 'password'> = {
    required: 'Password is required',
    minLength: {
        value: 8,
        message: 'Password must have at least 8 characters'
    },
    maxLength: {
        value: 128,
        message: 'Password is too long'
    }
}