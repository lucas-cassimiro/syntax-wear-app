// import { useState } from 'react'
// import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider, createRouter } from '@tanstack/react-router'
import { routeTree } from './router-tree-gen'
import { CartProvider } from './contexts/CartContext'

const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

function App() {
  // const [queryClient] = useState(
  //   () => 
  //     new QueryClient({
  //       defaultOptions: {
  //         queries: {
  //           staleTime: 1000 * 60 * 5 // 5 minutes
  //         },
  //       },
  //     })
  // )

  return (
    // <QueryClientProvider client={QueryClient}>
    //   <RouterProvider router={router} />
    // </QueryClientProvider>
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  )
}

export default App
