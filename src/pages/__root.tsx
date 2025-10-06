import React from 'react'
import { HeadContent, Outlet, createRootRoute } from '@tanstack/react-router'

export const Route = createRootRoute({
    component: RootComponent,
})

function RootComponent() {
    return (
        <React.Fragment>
            <HeadContent />

            <main>
                <Outlet />
            </main>
        </React.Fragment>
    )
}
