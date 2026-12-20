'use client'
import Link from 'next/link'
import NavbarUserArea from './navbar-user-area'
import { ThemeControl } from '@repo/shared'
import { usePathname } from 'next/navigation'
import NavbarMobileDrawer from './navbar-mobile-drawer'
import useCart from '@/features/cart/hooks/use-cart'
import { MdError } from 'react-icons/md'
import useMe from '@/features/auth/hooks/use-me'

export default function Navbar() {

    const { data, isError } = useCart()
    const { isSuccess } = useMe()

    const pathname = usePathname()
    if (pathname === '/login') return null

    return (
        <header className='bg-base-100 fixed top-0 left-0 z-9999 w-dvw shadow-sm'>
            <nav className='container mx-auto px-5 py-3 h-16 flex items-center justify-between'>
                {/* logo */}
                <Link href={'/'} className='font-bold text-lg'>Omni Commerce</Link>
                {/* navigation */}
                <div className='flex items-center gap-1'>
                    {/* theme control*/}
                    <ThemeControl />
                    {/* cart */}
                    <Link href={'/cart'} className='hidden lg:inline-flex btn btn-circle btn-ghost me-3 md:me-5 indicator'>
                        {data?.data && <span className="indicator-item badge bg-sky-800 badge-xs mt-1 text-white">
                            {data.data.items.length}
                        </span>}
                        {(isError && isSuccess) && <span className='indicator-item mt-1 me-1 text-rose-600'><MdError /></span>}
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                            <path d="M2.25 2.25a.75.75 0 0 0 0 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 0 0-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 0 0 0-1.5H5.378A2.25 2.25 0 0 1 7.5 15h11.218a.75.75 0 0 0 .674-.421 60.358 60.358 0 0 0 2.96-7.228.75.75 0 0 0-.525-.965A60.864 60.864 0 0 0 5.68 4.509l-.232-.867A1.875 1.875 0 0 0 3.636 2.25H2.25ZM3.75 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM16.5 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z" />
                        </svg>
                    </Link>
                    {/* user / auth */}
                    <div className='hidden lg:block'>
                        <NavbarUserArea />
                    </div>
                    {/* drawer */}
                    <NavbarMobileDrawer />
                </div>
            </nav>
        </header>
    )
}
