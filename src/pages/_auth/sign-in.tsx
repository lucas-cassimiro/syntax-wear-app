import { createFileRoute, Link } from '@tanstack/react-router'
import Logo from '/assets/logo.png'

export const Route = createFileRoute('/_auth/sign-in')({
  component: SignIn,
  head: () => ({
    meta: [
      {
        title: 'Sign in | Syntax Wear'
      },
    ],
  }),
})

function SignIn() {
  return (
    <section className='bg-[#f5f5f5] h-screen w-full flex justify-center items-center p-5'>
      <div className='w-[450px] bg-white rounded-[18px] p-10'>
        <div className='flex flex-col'>
          <Link to='/' className='self-center mb-5'>
            <img src={Logo} alt='Logo' className='w-[160px] ' />
          </Link>
          <h2 className='text-black font-bold text-[21px] mb-2'>Sign in</h2>
          <p className='text-[#000000a8] text-sm mb-5'>Choose how you'd like to sign in</p>
          <button className='w-full py-4 bg-[#5433EB] rounded-xl text-base text-white font-semibold cursor-pointer'>Sign in with shop</button>
          <div className="flex items-center my-4 text-sm text-black">
            <span className="flex-1 border-t border-gray-300"></span>
            <span className="px-3">or</span>
            <span className="flex-1 border-t border-gray-300"></span>
          </div>
          <form className='flex flex-col gap-3.5'>
            <input type='email' placeholder='Email' className='border rounded-[1px] border-gray-200 w-full text-black p-3'/>
            <button className='bg-[#212A2F] w-full p-3.5 rounded-[1px] cursor-pointer'>Continue</button>
          </form>
          <p className='text-black mt-3.5'>
            Ainda não possui uma conta?
            <Link to='/sign-up' className='ml-1 text-[#5433EB]'>Cadastre-se!</Link>
          </p>
        </div>
      </div>
    </section>
  )
}
