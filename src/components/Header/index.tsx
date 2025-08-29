// import { Link } from 'react-router-dom'
import Logo from '/assets/logo.png'
import IconUser from '/assets/icon-user.png'
import IconAbout from '/assets/icon-about.png'
import IconCart from '/assets/icon-cart.png'

const NAVIGATION_CATEGORIES = [
    { name: 'Masculino', href: '/masculino' },
    { name: 'Feminino', href: '/feminino' },
    { name: 'Outlet', href: '/outlet' },
]

const OTHER_NAVIGATIONS = [
    { name: 'Nossas lojas', href: '/nossas-lojas' },
    { name: 'Sobre', href: '/sobre' },
    { icon: IconUser, href: '/login', alt: 'Login' },
    { icon: IconAbout, href: '/about', alt: 'Sobre' },
    { icon: IconCart, href: '/cart', alt: 'Carrinho' },
]

export const Header = () => {
    return (
        <header className="w-full px-5 py-2.5 bg-white rounded-2xl flex justify-between items-center">
            <img src={Logo} alt="Logo da empresa Syntax Wear" className="h-10" />

            {/* Navegação principal */}
            <nav className="flex justify-start items-center">
                <ul className="flex gap-4">
                    {NAVIGATION_CATEGORIES.map((link, index) => (
                        <li key={index}>
                            <a href={link.href}>{link.name}</a>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Outras navegações */}
            <div className="flex justify-start items-center">
                <ul className="flex gap-3">
                    {OTHER_NAVIGATIONS.map((link, index) => (
                        <li key={index}>
                            <a href={link.href} className="flex items-center gap-1">
                                {link.name && <span>{link.name}</span>}
                                {link.icon && (
                                    <img
                                        src={link.icon}
                                        alt={link.alt}
                                        className="w-6 h-6"
                                    />
                                )}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </header>
    )
}
