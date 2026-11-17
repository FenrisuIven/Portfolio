import clsx from "clsx";
import { InputHTMLAttributes } from "react";
import { Field, Input as HeadlessInput, Label as HeadlessLabel } from "@headlessui/react";

export const Input = ({
  type,
  name,
  label
}: InputHTMLAttributes<HTMLInputElement> & {
  label?: string
}) => {
  return <>
    <Field>
      {label && <HeadlessLabel
        className="font-semibold text-p-600"
        style={{
          textShadow: "0 -1px 1px color-mix(in srgb, var(--p-800) 20%, transparent), 0 1px 1px color-mix(in srgb, var(--p-50) 20%, transparent)"
        }}
      >
        {label}
      </HeadlessLabel>}
      <span className={clsx(
        "flex flex-1 justify-items-stretch w-min bg-p-100/15 rounded-xl backdrop-blur-xs",
        //"border-solid border-3 border-t-p-50/75 border-l-p-50/75 border-r-p-300/75 border-b-p-300/75"
        "inset-shadow-sm inset-shadow-p-50/75"
      )}
        style={{
          "boxShadow": "inset 0 2px 4px 0 color-mix(in srgb, var(--p-50) 75%, transparent), inset 0 -2px 4px 0 color-mix(in srgb, var(--p-500) 75%, transparent)"
        }}
      >
        <HeadlessInput name={name} type={type} className={clsx(
          "px-4 py-2 font-medium text-p-800",
          "focus:outline-0",
          "autofill:rounded-lg"
        )} />
      </span>
    </Field>
  </>
};

