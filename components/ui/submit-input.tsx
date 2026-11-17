import { Input as HeadlessInput } from "@headlessui/react"
import clsx from "clsx"
import { InputHTMLAttributes } from "react"

export const SubmitInput = ({
  type,
  name,
  variant
}: InputHTMLAttributes<HTMLInputElement> & {
  variant?: "primary" | "secondary" | "outline"
}) => {
  if (variant == null || variant.length === 0) variant = "primary";

  return <>
    <span className={clsx(
      "flex flex-1 justify-items-stretch w-min rounded-xl transition-all mt-4 backdrop-blur-xs",
      variant === "primary" && [
        "bg-p-100/15 font-medium text-p-700",
        "hover:bg-p-200/15 hover:text-p-800",
      ],
    )}
      style={{
        boxShadow: "inset 0 2px 4px 0 color-mix(in srgb, var(--p-50) 75%, transparent), inset 0 -2px 4px 0 color-mix(in srgb, var(--p-500) 75%, transparent)"
      }}
    >
      <HeadlessInput type={type} name={name} className={clsx(
        "px-4 py-2"
      )}
        style={{
          textShadow: "0 -1px 1px color-mix(in srgb, var(--p-800) 20%, transparent), 0 1px 1px color-mix(in srgb, var(--p-50) 20%, transparent)"
        }}
      />
    </span>
  </>
}
