import { createFileRoute } from '@tanstack/react-router'
import { Gallery } from '../components/Gallery'

export const Route = createFileRoute('/')({
    component: Home,
    head: () => ({
        meta: [
            {
                title: 'Home | Syntax Wear'
            },
        ],
    }),
})

function Home() {
    return (
        <div>
            <Gallery />
        </div>
    )
}
