import BannerImage from '/assets/banner.jpg'

export const Banner = () => {
    return (
       <section className='container'>
            <img src={BannerImage} alt='Banner' className='h-[500px] w-full'/>
       </section>
    )
}
