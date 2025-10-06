import Logo from '/assets/logo.png'
import IconUser from '/assets/icon-user.png'
import IconAbout from '/assets/icon-about.png'
import IconMenu from '/assets/icon-menu.png'
import { Link } from '@tanstack/react-router'
import { Cart } from '../Cart'
import { FaRegCircleUser } from "react-icons/fa6";

import { useState } from 'react'

const NAVIGATION_CATEGORIES = [
    { name: 'Masculino', href: '/masculino' },
    { name: 'Feminino', href: '/feminino' },
    { name: 'Outlet', href: '/outlet' },
]

const OTHER_NAVIGATIONS = [
    { name: 'Nossas lojas', href: '/nossas-lojas' },
    { name: 'Sobre', href: '/sobre' },
    { icon: IconUser, href: '/sign-in', alt: 'Login' },
    { icon: IconAbout, href: '/about', alt: 'Sobre' },
]

export const Header = () => {
    const [menuMobileIsOpen, setMenuMobileIsOpen] = useState<boolean>(false)


    return (
        <header className="w-full px-5 py-2.5 bg-white rounded-2xl flex justify-between items-center text-black">
            <Link to='/'>
                <img src={Logo} alt="Logo da empresa Syntax Wear" className="h-10" />
            </Link>

            <button className='lg:hidden cursor-pointer' onClick={() => setMenuMobileIsOpen(!menuMobileIsOpen)}>
                <img src={IconMenu} alt='Menu de navegação' />
            </button>

            <div
                className={`${menuMobileIsOpen ? 'w-full opacity-100 visible bg-black/60' : 'w-0'
                    } flex h-full w-0 overflow-hidden opacity-0 transition-colors duration-75 ease-in-out fixed top-0 bottom-0 left-0`}
                onClick={() => setMenuMobileIsOpen(!menuMobileIsOpen)}
            >
                <div
                    className={`${menuMobileIsOpen ? 'w-[280px] h-full tablet:w-[300px]' : 'w-0'
                        } relative w-0 transition-all duration-700 ease-in-out bg-white overflow-hidden z-[9999]`}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className='bg-black text-[#c0c0c0] flex p-5 gap-5 items-center w-[280px]'>
                        <FaRegCircleUser className='h-5 w-5'/>
                        <p>Olá, Faça seu login</p>
                    </div>

                    <ul className="">
                        {NAVIGATION_CATEGORIES.map((link, index) => (
                            <li key={index}>
                                <a href={link.href}>{link.name}</a>
                            </li>
                        ))}
                    </ul>

                    <ul className="">
                        {OTHER_NAVIGATIONS.map((link, index) => (
                            <li key={index}>
                                <a href={link.href}>
                                    {link.name && <span>{link.name}</span>}
                                    {link.icon && (
                                        <img
                                            src={link.icon}
                                            alt={link.alt}
                                            className="w-5 h-5"
                                        />
                                    )}
                                </a>
                            </li>
                        ))}
                        <Cart />
                    </ul>
                </div>
            </div>

            <nav className="hidden lg:flex justify-start items-center">
                <ul className="flex gap-10">
                    {NAVIGATION_CATEGORIES.map((link, index) => (
                        <li key={index}>
                            <a href={link.href}>{link.name}</a>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="hidden lg:flex justify-start items-center">
                <ul className="flex gap-10 items-center">
                    {OTHER_NAVIGATIONS.map((link, index) => (
                        <li key={index}>
                            <a href={link.href}>
                                {link.name && <span>{link.name}</span>}
                                {link.icon && (
                                    <img
                                        src={link.icon}
                                        alt={link.alt}
                                        className="w-5 h-5"
                                    />
                                )}
                            </a>
                        </li>
                    ))}
                    <Cart />
                </ul>
            </div>
        </header>
    )
}
