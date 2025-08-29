export const HeroContent = () => {
    return (
        <div className="relative z-10 w-full px-24 pb-24 flex flex-col justify-start items-end">
            <div className="w-96 flex flex-col justify-center items-center gap-10">
                <div className="w-full flex flex-col justify-start items-end gap-2.5">
                    <h2 className="w-full text-center text-white text-xl font-medium font-ubuntu leading-normal tracking-wider">
                        Krypton One
                    </h2>
                    <h1 className="w-full text-center text-white text-3xl font-medium font-ubuntu leading-9 tracking-widest">
                        Transforme qualquer passo em presença.
                    </h1>
                </div>

                <div className="flex justify-start items-start gap-4">
                    <button>
                        Ver modelos
                    </button>
                    <button>
                        Comprar
                    </button>
                </div>
            </div>
        </div>
    )
}
