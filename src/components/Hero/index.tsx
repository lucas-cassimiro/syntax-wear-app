import { Header } from '../Header'
import { HeroContent } from '../HeroContent'
import Banner from '/assets/banner.jpg'

export const Hero = () => {
    return (
        <section className="container relative w-full h-[500px] rounded-[20px] flex flex-col justify-between overflow-hidden mb-10">
            <img
                src={Banner}
                alt="Banner principal"
                className="absolute w-full h-full object-cover rounded-[20px]"
            />

            <div className="absolute w-full h-full bg-gradient-to-l from-black/0 to-black/30 rounded-[20px] z-0" />

            <div className="relative z-10 w-full p-5">
                <Header />
            </div>

            {/* Centraliza automaticamente em telas menores */}
            <div className="relative w-full flex justify-end md:justify-center items-center">
                <HeroContent />
            </div>
        </section>
    )
}
