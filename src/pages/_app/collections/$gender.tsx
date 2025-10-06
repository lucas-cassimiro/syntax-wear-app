import { createFileRoute } from '@tanstack/react-router'
import { ProductList } from '../../../components/ProductList'
import { products } from '../../../mocks'

export const Route = createFileRoute('/_app/collections/$gender')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <section className='container flex flex-col'>
      <h1 className='text-black text-2xl mb-10'>Produtos</h1>

      <div>
          <ProductList products={products} />
      </div>
      <button className='bg-black px-10 py-5 self-center cursor-pointer mb-10 rounded-md'>Carregar mais</button>
    </section>
  )
}
