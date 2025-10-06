import { Outlet, createFileRoute } from '@tanstack/react-router'
import { Hero } from '../components/Hero'
import { Footer } from '../components/Footer'

export const Route = createFileRoute('/_app')({
  component: AppLayout,
})

function AppLayout() {
  return (
    <div>
      <Hero />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
