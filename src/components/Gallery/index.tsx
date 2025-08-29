import CardOne from '/assets/gallery-1.png'
import TenisAzul from '/assets/gallery-2.png'
import Minazinha from '/assets/galllery-4.png'
import Coloridao from '/assets/gallery-5.png'
import Cinza from '/assets/gallery-3.png'
import Banner from '/assets/banner.jpg'

export const Gallery = () => {
    return (
        <section className='container grid grid-cols-12 gap-8 auto-rows-[250px]'>
            <div className='col-span-12 md:col-span-6 row-span-2 overflow-hidden rounded-[20px] order-1'>
                <img
                    src={Banner}
                    className='w-full h-full object-cover'
                />
            </div>

            <div className='col-span-12 md:col-span-6 row-span-1 overflow-hidden rounded-[20px] order-5 md:order-2'>
                <img
                    src={CardOne}
                    className='w-full h-full object-cover'
                />
            </div>

            <div className='col-span-6 md:col-span-3 row-span-2 overflow-hidden rounded-[20px] order-3'>
                <img
                    src={Minazinha}
                    className='w-full h-full object-cover'
                />
            </div>

            <div className='col-span-6 md:col-span-3 row-span-1 overflow-hidden rounded-[20px] order-4'>
                <img
                    src={Coloridao}
                    className='w-full h-full object-cover'
                />
            </div>

            <div className='col-span-12 md:col-span-6 row-span-1 overflow-hidden rounded-[20px] order-2 md:order-5'>
                <img
                    src={TenisAzul}
                    className='w-full h-full object-cover'
                />
            </div>

            <div className='col-span-6 md:col-span-3 row-span-1 overflow-hidden rounded-[20px] order-4 md:order-6'>
                <img
                    src={Cinza}
                    className='w-full h-full object-cover'
                />
            </div>
        </section>
    )
}
