import { createContext, useContext } from 'react'

export type FormFieldValue = string | number | boolean | Date | undefined | null
export type FormValues = Record<string, FormFieldValue>
export type FormErrors<T extends FormValues = FormValues> = Partial<Record<keyof T, string>>
export type FormTouched<T extends FormValues = FormValues> = Partial<Record<keyof T, boolean>>

export interface FieldValidationRule<T extends FormValues = FormValues> {
  required?: string | boolean
  minLength?: { value: number; message: string }
  maxLength?: { value: number; message: string }
  pattern?: { value: RegExp; message: string }
  validate?: (value: FormFieldValue, values: T) => string | undefined
}

export type FormValidationSchema<T extends FormValues = FormValues> = Partial<
  Record<keyof T, FieldValidationRule<T>>
>

export interface FormContextValue<T extends FormValues = FormValues> {
  values: T
  errors: FormErrors<T>
  touched: FormTouched<T>
  isSubmitting: boolean
  isSubmitted: boolean
  disabled: boolean
  setFieldValue: <K extends keyof T>(name: K, value: T[K]) => void
  setFieldTouched: (name: keyof T) => void
  setFieldError: (name: keyof T, message?: string) => void
  registerRule: (name: keyof T, rule?: FieldValidationRule<T>) => void
  reset: (nextValues?: T) => void
}

export const FormContext = createContext<FormContextValue<FormValues> | null>(null)

export function useFormContext<T extends FormValues = FormValues>(): FormContextValue<T> {
  const ctx = useContext(FormContext)
  if (!ctx) {
    throw new Error('useFormContext must be used inside a <Form> component')
  }
  return ctx as unknown as FormContextValue<T>
}
