import { useContext } from 'react'
import IconCart from '/assets/icon-cart.png'
import { CartContext } from '../../contexts/CartContext'
import { IoIosClose } from "react-icons/io"
import { MdClose } from "react-icons/md"

export const Cart = () => {
    const { cart,
        removeProductFromCart,
        cartIsOpen,
        setCartIsOpen,
        productCartDecrement,
        productCartIncrement
    } = useContext(CartContext)

    return (
        <>
            <button className='cursor-pointer' onClick={() => setCartIsOpen(!cartIsOpen)}>
                <img src={IconCart} alt='Icon cart' />
            </button>

            <div
                className={`${cartIsOpen ? 'w-full opacity-100 visible bg-black/60' : 'w-0'
                    } flex flex-row-reverse h-full w-0 overflow-hidden opacity-0 transition-colors duration-75 ease-in-out fixed top-0 bottom-0 left-0`}
                onClick={() => setCartIsOpen(!cartIsOpen)}
            >
                <div
                    className={`${cartIsOpen ? 'w-[425px] h-full tablet:w-[300px]' : 'w-0'
                        } relative w-0 transition-all duration-700 ease-in-out pt-6 bg-white overflow-hidden z-[9999]`}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="relative flex items-center">
                        <button
                            className="absolute right-4 text-xl"
                            onClick={() => setCartIsOpen(false)}
                        >
                            <MdClose className='w-6 h-6'/>
                        </button>
                        <p className="text-2xl font-bold ml-6 w-[300px]">Carrinho ({cart.length})</p>
                    </div>


                    <ul className='max-w-full px-4 overflow-y-auto scrollbar-hide h-[calc(100%_-_140px)]'>
                        <div className='pt-6'>
                            {cart.map(product => (
                                <li key={product.id} className='flex gap-1 flex-col px-6 py-4 w-[393px]'>
                                    <button
                                        className="self-end text-xs cursor-pointer"
                                        onClick={() => removeProductFromCart(product)}
                                    >
                                        <IoIosClose className='h-6 w-6'/>
                                    </button>
                                    <div className='flex gap-4'>
                                        <img src={product.image} alt='a' className='w-16 h-16' />

                                        <div className='flex flex-col items-start'>
                                            <p className='mb-1 text-sm'>{product.name}</p>
                                            <p className='mb-1 text-xs'>Quantidade: {product.quantity}</p>
                                            <p className='mb-3.5'>
                                                <span className='font-bold mr-1.5'>R${product.price}</span>
                                                à vista
                                            </p>
                                            <div className='border flex gap-6 py-1 px-3 items-start'>
                                                <button onClick={() => productCartDecrement(product)} className='cursor-pointer'>-</button>
                                                <p>{product.quantity}</p>
                                                <button onClick={() => productCartIncrement(product)} className='cursor-pointer'>+</button>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </div>
                    </ul>


                    <div className='absolute p-4 bottom-0 bg-white w-full h-[100px]'>
                        <button className='w-full h-full bg-black text-white rounded-[2px]'>
                            Fechar pedido
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}