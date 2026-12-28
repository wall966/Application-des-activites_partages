import type { ButtonHTMLAttributes } from 'react'
import { buttonClass, type ButtonVariant } from './buttonClass'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  block?: boolean
}

export function Button({ variant = 'primary', block, className, type = 'button', ...props }: Props) {
  return <button type={type} className={buttonClass(variant, { block, className })} {...props} />
}
