import { cva, type VariantProps } from "class-variance-authority"
import React from "react"

export const cardvariants = cva(
	`
  rounded-lg border border-solid border-gray-200
  bg-white shadow-sm`,
	{
		variants: {
			size: {
				none: "",
				md: "p-5",
			},
		},
		defaultVariants: {
			size: "md",
		},
	},
)

interface CardProps
	extends VariantProps<typeof cardvariants>,
		React.ComponentProps<"div"> {
	as?: keyof React.JSX.IntrinsicElements
}

export default function Card({
	as = "div",
	size,
	children,
	className,
	...props
}: CardProps) {
	return React.createElement(
		as,
		{
			className: cardvariants({ size, className }),
			...props,
		},
		children,
	)
}
