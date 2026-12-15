'use client'
import { AuthLogin, NormalizedError, User } from '@repo/shared'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai'
import { emailRegisterOptions, passwordRegisterOptions } from '../validate/inputs-validations'
import { authApi } from '../services/auth.service'
import { authSignalKey } from './auth-sync'
import { useRouter } from 'next/navigation'
import { useQueryClient } from '@tanstack/react-query'

export default function LoginForm() {

    const [visible, setVisible] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [isSuccess, setSuccess] = useState(false)
    const [isError, setIsError] = useState(false)
    const [message, setMessage] = useState('')
    const { register, handleSubmit, formState: { errors } } = useForm<AuthLogin>({
        defaultValues: {
            email: 'owner@alpha.test',
            password: 'Password123!'
        }
    })
    const router = useRouter()
    const qc = useQueryClient()
    const loginSubmit = async (data: AuthLogin) => {
        if (isLoading) return
        setIsLoading(true)
        try {
            await authApi.login(data)
            setIsError(false)
            setSuccess(true)
            setMessage('Logged in successfully!')
            localStorage.setItem(authSignalKey, crypto.randomUUID())
            qc.removeQueries({ queryKey: ['me'] })
            qc.removeQueries({ queryKey: ['cart'] })
            await qc.invalidateQueries({ queryKey: ['me'] })
            await qc.invalidateQueries({ queryKey: ['cart'] })
            router.replace('/')
            router.refresh()
            setTimeout(() => {
                setMessage('')
                setSuccess(false)
            }, 2000)
        } catch (error) {
            const normalError = error as NormalizedError
            setSuccess(false)
            setIsError(true)
            setMessage(normalError.message)
        } finally {
            setIsLoading(false)
        }
    }
    return (
        <form onSubmit={handleSubmit(loginSubmit)} className="flex flex-col my-5 gap-4">
            {/* Email */}
            <label className="floating-label">
                <span>Email</span>
                <input {...register('email', emailRegisterOptions)} name="email" type="text" placeholder="Email ..." className="input input-md bg-base-200 rounded-2xl" />
            </label>
            {/* email errors */}
            {errors.email && <div className='text-xs text-error -mt-2 ps-3'>{errors.email.message}</div>}
            {/* Password */}
            <div className="join w-full">
                <label className="floating-label w-full">
                    <span>Password</span>
                    <input {...register('password', passwordRegisterOptions)} type={visible ? 'text' : 'password'} placeholder="Password ..." className="input input-md bg-base-200 rounded-s-2xl" />
                </label>
                {/* hide btn */}
                <button onClick={() => setVisible(!visible)} type="button" className="btn bg-base-300 ring-0 outline-0 border-0 join-item rounded-e-2xl">
                    {visible ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
                </button>
            </div>
            {/* password errors */}
            {errors.password && <div className='text-xs text-error -mt-2 ps-3'>{errors.password.message}</div>}
            {/* Submit */}
            <button disabled={isLoading || isSuccess} className="btn btn-block rounded-2xl bg-base-300" type="submit">
                {isLoading ? <span className='loading loading-dots loading-sm mt-1' /> : 'Login'}
            </button>
            {/* messages */}
            {message && <div className={`text-xs text-center px-3 py-2 font-semibold ${isError ? 'bg-rose-800' : 'bg-teal-700'} text-white rounded-xl`}>
                {message}
            </div>}
        </form>
    )
}
