import { createFileRoute } from '@tanstack/react-router'
import { Gallery } from '../../components/Gallery'
import CategoryCards from '../../components/CategoryCards'

export const Route = createFileRoute('/_app/')({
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
            <CategoryCards />
            <Gallery />
        </div>
    )
}
