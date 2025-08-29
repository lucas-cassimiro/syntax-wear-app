import React from 'react'
import { HeadContent, Outlet, createRootRoute } from '@tanstack/react-router'
// import { Header } from '../components/Header'
import { Hero } from '../components/Hero'

export const Route = createRootRoute({
    component: RootComponent,
})

function RootComponent() {
    return (
        <React.Fragment>
            <HeadContent />

            <div>
                <Hero />
                <main>
                    <Outlet />
                </main>
            </div>
        </React.Fragment>
    )
}
