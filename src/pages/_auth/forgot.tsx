import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/forgot')({
  component: Forgot,
  head: () => ({
    meta: [
      {
        title: 'Forgot | Syntax Wear'
      },
    ],
  }),
})

function Forgot() {
  return <div>Hello "/_auth/forgot"!</div>
}
