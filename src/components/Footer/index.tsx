import IconInstagram from '/assets/icon-instagram.png'
import IconWhatsapp from '/assets/icon-whatsapp.png'
import IconTiktok from '/assets/icon-tiktok.png'
import IconFacebook from '/assets/icon-facebook.png'

export const Footer = () => {
    return (
        <footer className="bg-[#333333] ">
            <div className="container">
                <div className='flex flex-col lg:flex-row justify-between p-10 gap-20'>
                    <div className='flex flex-col gap-8 text-white max-w-[344px]'>
                        <form className='flex flex-col'>
                            <label htmlFor="newsletter" className='text-white'>Inscreva-se em nosso e-mail</label>
                            <input
                                type="email"
                                name="newsletter"
                                id="newsletter"
                                placeholder="email@email.com"
                                className='rounded-[30px] bg-white py-3 px-5'
                            />
                        </form>
                        <div>
                            <p className='mb-4 text-[#ededed] text-xl'>Redes sociais</p>
                            <ul className='flex gap-5'>
                                <li>
                                    <a>
                                        <img src={IconInstagram} alt='Instagram' />
                                    </a>
                                </li>
                                <li>
                                    <a>
                                        <img src={IconWhatsapp} alt='Instagram' />
                                    </a>
                                </li>
                                <li>
                                    <a>
                                        <img src={IconTiktok} alt='Instagram' />
                                    </a>
                                </li>
                                <li>
                                    <a>
                                        <img src={IconFacebook} alt='Instagram' />
                                    </a>

                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className='flex flex-col gap-8 sm:flex-row'>
                        <nav>
                            <ul className='flex flex-col gap-4 text-xl'>
                                <li>
                                    <a href="">Masculino</a>
                                </li>
                                <li>
                                    <a href="">Casual</a>
                                </li>
                                <li>
                                    <a href="">Esporte</a>
                                </li>
                                <li>
                                    <a href="">Moderno</a>
                                </li>
                                <li>
                                    <a href="">Futurista</a>
                                </li>
                            </ul>
                        </nav>

                        <nav>
                            <ul className='flex flex-col gap-4 text-xl'>
                                <li>
                                    <a href="">Feminino</a>
                                </li>
                                <li>
                                    <a href="">Casual</a>
                                </li>
                                <li>
                                    <a href="">Esporte</a>
                                </li>
                                <li>
                                    <a href="">Moderno</a>
                                </li>
                                <li>
                                    <a href="">Futurista</a>
                                </li>
                            </ul>
                        </nav>

                        <nav>
                            <ul className='flex flex-col gap-4 text-xl'>
                                <li>
                                    <a href="">Outlet</a>
                                </li>
                                <li>
                                    <a href="">Masculino</a>
                                </li>
                                <li>
                                    <a href="">Feminino</a>
                                </li>
                            </ul>
                        </nav>

                        <nav>
                            <ul className='flex flex-col gap-4 text-xl'>
                                <li>
                                    <a href="">Nossas lojas</a>
                                </li>
                                <li>
                                    <a href="">Loja física</a>
                                </li>
                                <li>
                                    <a href="">Loja online</a>
                                </li>
                            </ul>
                        </nav>

                        <nav>
                            <ul className='flex flex-col gap-4 text-xl'>
                                <li>
                                    <a href="">Sobre</a>
                                </li>
                                <li>
                                    <a href="">Quem somos</a>
                                </li>
                                <li>
                                    <a href="">Missão</a>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </div>

                <div className='border-t border-white py-5'>
                    <p className='text-center text-white text-xl'>Copyright. All Rights Reserved</p>
                </div>
            </div>
        </footer>
    )
}