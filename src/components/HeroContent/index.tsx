export const HeroContent = () => {
    return (
        <div className="relative w-full px-6 md:px-24 pb-24 flex flex-col justify-start items-center md:items-end text-center md:text-right">
            <div className="w-full max-w-md flex flex-col justify-center items-center md:items-end gap-10">
                <div className="w-full flex flex-col justify-start items-center md:items-end gap-2.5">
                    <h2 className="w-full text-white text-xl font-medium font-ubuntu leading-normal tracking-wider">
                        Krypton One
                    </h2>
                    <h1 className="w-full text-white text-3xl font-medium font-ubuntu leading-9 tracking-widest">
                        Transforme qualquer passo em presença.
                    </h1>
                </div>

                <div className="flex flex-col sm:flex-row justify-center md:justify-end items-center gap-4">
                    <button className="bg-white text-black px-5 py-2 rounded-full font-medium hover:bg-gray-100 transition">
                        Ver modelos
                    </button>
                    <button className="bg-transparent border border-white text-white px-5 py-2 rounded-full font-medium hover:bg-white hover:text-black transition">
                        Comprar
                    </button>
                </div>
            </div>
        </div>
    )
}
