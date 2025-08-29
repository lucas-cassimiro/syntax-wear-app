import {
    forwardRef,
    type AnchorHTMLAttributes,
    type ButtonHTMLAttributes,
    type ElementType,
} from "react"

type ButtonTypes =
    | AnchorHTMLAttributes<HTMLAnchorElement>
    | ButtonHTMLAttributes<HTMLButtonElement>

export type ButtonProps = {
    as?: ElementType
    hasIcon?: boolean
    className?: string
} & ButtonTypes

const Button = forwardRef<HTMLAnchorElement | HTMLButtonElement, ButtonProps>(
    (
        {
            as: Component = "a",
            children,
            hasIcon,
            className,
            ...props
        },
        ref
    ) => {
        return (
            <Component
                ref={ref}
                className={className}
                {...props}>
                {children}
                {/* {hasIcon && <IArrowRight className="text-xs lg:text-base" />} */}
            </Component>
        )
    }
)

Button.displayName = "Button"

export { Button }