import { RxHamburgerMenu } from 'react-icons/rx'
import NavbarUserArea from './navbar-user-area'
import Link from 'next/link'
import { AiOutlineUser } from 'react-icons/ai'
import useCart from '@/features/cart/hooks/use-cart'
import { FaClipboardList } from 'react-icons/fa'

export default function NavbarMobileDrawer() {
    const { data } = useCart()
    return (
        <div className="drawer w-fit lg:hidden">
            <input id="my-drawer-1" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content">
                {/* Page content here */}
                <label htmlFor="my-drawer-1" className="btn btn-circle btn-ghost">
                    <RxHamburgerMenu className='size-6' />
                </label>
            </div>
            <div className="drawer-side">
                <label htmlFor="my-drawer-1" aria-label="close sidebar" className="drawer-overlay"></label>
                <div className="menu bg-base-200 min-h-full w-60 p-4">
                    <h2 className='font-bold text-lg'>Omni Commerce</h2>
                    <div className='divider my-2'></div>
                    {/* auth */}
                    <NavbarUserArea />
                    <div className='divider my-2'></div>
                    <ul className='flex flex-col gap-4 mt-5'>
                        <li>
                            <Link
                                onClick={() => {
                                    document.getElementById('my-drawer-1')?.click()
                                }}
                                className='flex items-center rounded-2xl' href={'/cart'}>
                                <div className='indicator me-3'>
                                    {data?.data && <span className="indicator-item badge bg-sky-800 badge-xs text-white">
                                        {data.data.items.length}
                                    </span>}
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                                        <path d="M2.25 2.25a.75.75 0 0 0 0 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 0 0-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 0 0 0-1.5H5.378A2.25 2.25 0 0 1 7.5 15h11.218a.75.75 0 0 0 .674-.421 60.358 60.358 0 0 0 2.96-7.228.75.75 0 0 0-.525-.965A60.864 60.864 0 0 0 5.68 4.509l-.232-.867A1.875 1.875 0 0 0 3.636 2.25H2.25ZM3.75 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM16.5 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z" />
                                    </svg>
                                </div>
                                Cart
                            </Link>
                        </li>
                        <li>
                            <Link
                                onClick={() => {
                                    document.getElementById('my-drawer-1')?.click()
                                }}
                                className='flex items-center rounded-2xl' href={'/profile'}>
                                <AiOutlineUser className='size-6 me-3' />
                                Profile
                            </Link>
                        </li>
                        <li>
                            <Link
                                onClick={() => {
                                    document.getElementById('my-drawer-1')?.click()
                                }}
                                className='flex items-center rounded-2xl' href={'/orders'}>
                                <FaClipboardList className='size-6 me-3' />
                                Orders
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}
