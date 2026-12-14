import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FieldsetHTMLAttributes,
  type FormEvent,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import { cn } from '@/lib/cn'
import { Alert } from './Alert'
import { Button, type ButtonProps } from './Button'
import {
  FormContext,
  useFormContext,
  type FieldValidationRule,
  type FormErrors,
  type FormFieldValue,
  type FormTouched,
  type FormValidationSchema,
  type FormValues,
} from './form-context'

export type {
  FieldValidationRule,
  FormContextValue,
  FormErrors,
  FormFieldValue,
  FormTouched,
  FormValidationSchema,
  FormValues,
} from './form-context'

export type FormLayoutVariant = 'plain' | 'surface'

export interface FormProps<T extends FormValues = FormValues>
  extends Omit<HTMLAttributes<HTMLFormElement>, 'onSubmit'> {
  initialValues: T
  validationSchema?: FormValidationSchema<T>
  onSubmit: (values: T) => void | Promise<void>
  onReset?: () => void
  variant?: FormLayoutVariant
  disabled?: boolean
  children: ReactNode
}

function runFieldRule<T extends FormValues>(
  value: FormFieldValue,
  values: T,
  rule?: FieldValidationRule<T>,
): string | undefined {
  if (!rule) return undefined

  if (rule.required) {
    const isEmpty =
      value === undefined ||
      value === null ||
      value === false ||
      (typeof value === 'string' && value.trim() === '')
    if (isEmpty) {
      return typeof rule.required === 'string' ? rule.required : 'This field is required.'
    }
  }

  if (typeof value === 'string' && value.length > 0) {
    if (rule.minLength && value.length < rule.minLength.value) {
      return rule.minLength.message
    }
    if (rule.maxLength && value.length > rule.maxLength.value) {
      return rule.maxLength.message
    }
    if (rule.pattern && !rule.pattern.value.test(value)) {
      return rule.pattern.message
    }
  }

  if (rule.validate) {
    return rule.validate(value, values)
  }

  return undefined
}

/**
 * Zero-dependency accessible Form container managing values, validation rules,
 * touched states, async submission loading state, and error context for Nila UI inputs.
 */
export function Form<T extends FormValues = FormValues>({
  initialValues,
  validationSchema,
  onSubmit,
  onReset,
  variant = 'plain',
  disabled = false,
  className,
  children,
  ...props
}: FormProps<T>) {
  const [values, setValues] = useState<T>(initialValues)
  const [errors, setErrors] = useState<FormErrors<T>>({})
  const [touched, setTouched] = useState<FormTouched<T>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const fieldRulesRef = useRef<Partial<Record<keyof T, FieldValidationRule<T>>>>({})

  const registerRule = useCallback((name: keyof T, rule?: FieldValidationRule<T>) => {
    if (rule) {
      fieldRulesRef.current[name] = rule
    } else {
      delete fieldRulesRef.current[name]
    }
  }, [])

  const getMergedRule = useCallback(
    (name: keyof T): FieldValidationRule<T> | undefined => {
      return fieldRulesRef.current[name] ?? validationSchema?.[name]
    },
    [validationSchema],
  )

  const validateAll = useCallback(
    (nextValues: T): FormErrors<T> => {
      const nextErrors: FormErrors<T> = {}
      const keys = new Set<keyof T>([
        ...(Object.keys(nextValues) as Array<keyof T>),
        ...(Object.keys(validationSchema ?? {}) as Array<keyof T>),
        ...(Object.keys(fieldRulesRef.current) as Array<keyof T>),
      ])

      keys.forEach((key) => {
        const message = runFieldRule(nextValues[key], nextValues, getMergedRule(key))
        if (message) {
          nextErrors[key] = message
        }
      })

      return nextErrors
    },
    [getMergedRule, validationSchema],
  )

  const setFieldValue = useCallback(
    <K extends keyof T>(name: K, value: T[K]) => {
      setValues((prev) => {
        const nextValues = { ...prev, [name]: value }
        if (touched[name] || isSubmitted) {
          const message = runFieldRule(value, nextValues, getMergedRule(name))
          setErrors((prevErr) => {
            const copy = { ...prevErr }
            if (message) copy[name] = message
            else delete copy[name]
            return copy
          })
        }
        return nextValues
      })
    },
    [getMergedRule, isSubmitted, touched],
  )

  const setFieldTouched = useCallback(
    (name: keyof T) => {
      setTouched((prev) => ({ ...prev, [name]: true }))
      setValues((current) => {
        const message = runFieldRule(current[name], current, getMergedRule(name))
        setErrors((prevErr) => {
          const copy = { ...prevErr }
          if (message) copy[name] = message
          else delete copy[name]
          return copy
        })
        return current
      })
    },
    [getMergedRule],
  )

  const setFieldError = useCallback((name: keyof T, message?: string) => {
    setErrors((prev) => {
      const copy = { ...prev }
      if (message) copy[name] = message
      else delete copy[name]
      return copy
    })
  }, [])

  const reset = useCallback(
    (nextValues?: T) => {
      setValues(nextValues ?? initialValues)
      setErrors({})
      setTouched({})
      setIsSubmitted(false)
      onReset?.()
    },
    [initialValues, onReset],
  )

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (disabled || isSubmitting) return

    setIsSubmitted(true)
    const nextErrors = validateAll(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    try {
      setIsSubmitting(true)
      await onSubmit(values)
    } finally {
      setIsSubmitting(false)
    }
  }

  const contextValue = useMemo(
    () => ({
      values,
      errors,
      touched,
      isSubmitting,
      isSubmitted,
      disabled,
      setFieldValue,
      setFieldTouched,
      setFieldError,
      registerRule,
      reset,
    }),
    [
      disabled,
      errors,
      isSubmitted,
      isSubmitting,
      registerRule,
      reset,
      setFieldError,
      setFieldTouched,
      setFieldValue,
      touched,
      values,
    ],
  )

  return (
    <FormContext.Provider
      value={contextValue as unknown as React.ContextType<typeof FormContext>}
    >
      <form
        noValidate
        onSubmit={handleSubmit}
        className={cn(
          'space-y-6',
          variant === 'surface' &&
            'rounded-xl border border-border-subtle bg-bg-surface bg-noise p-6 shadow-highlight-subtle',
          className,
        )}
        {...props}
      >
        {children}
      </form>
    </FormContext.Provider>
  )
}

/* ============================================================================
   COMPOSABLE FORM LAYOUT & FIELD SUBCOMPONENTS
   ============================================================================ */

export interface FormSectionProps extends FieldsetHTMLAttributes<HTMLFieldSetElement> {
  title?: string
  description?: string
  bordered?: boolean
}

/**
 * Groups related form fields with an optional heading, description, and hairline divider.
 */
export function FormSection({
  title,
  description,
  bordered = false,
  className,
  children,
  ...props
}: FormSectionProps) {
  return (
    <fieldset
      className={cn(
        'space-y-4 border-0 p-0 m-0',
        bordered && 'border-b border-border-subtle pb-6',
        className,
      )}
      {...props}
    >
      {(title || description) && (
        <div className="space-y-1">
          {title && <legend className="text-h4 text-text-primary">{title}</legend>}
          {description && <p className="text-small text-text-secondary">{description}</p>}
        </div>
      )}
      <div className="space-y-4">{children}</div>
    </fieldset>
  )
}

export interface FormRowProps extends HTMLAttributes<HTMLDivElement> {
  columns?: 1 | 2 | 3
}

const COLUMN_CLASSES: Record<1 | 2 | 3, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
}

/**
 * Responsive multi-column grid row for placing side-by-side form inputs.
 */
export function FormRow({ columns = 2, className, children, ...props }: FormRowProps) {
  return (
    <div className={cn('grid gap-4', COLUMN_CLASSES[columns], className)} {...props}>
      {children}
    </div>
  )
}

export interface FormFieldRenderProps<TValue extends FormFieldValue = FormFieldValue> {
  name: string
  value: TValue
  onChange: (value: TValue) => void
  onBlur: () => void
  error?: string
  disabled: boolean
}

export interface FormFieldProps<TValue extends FormFieldValue = FormFieldValue> {
  name: string
  rules?: FieldValidationRule
  children: (field: FormFieldRenderProps<TValue>) => ReactNode
}

/**
 * Connects any Nila UI form control (`Input`, `Select`, `DatePicker`, `Textarea`, `Checkbox`, `Switch`, `RadioGroup`)
 * to the enclosing `<Form>` state and validation rules.
 */
export function FormField<TValue extends FormFieldValue = FormFieldValue>({
  name,
  rules,
  children,
}: FormFieldProps<TValue>) {
  const { values, errors, disabled, isSubmitting, setFieldValue, setFieldTouched, registerRule } =
    useFormContext()

  useEffect(() => {
    registerRule(name, rules)
    return () => registerRule(name, undefined)
  }, [name, registerRule, rules])

  return (
    <>
      {children({
        name,
        value: values[name] as TValue,
        onChange: (val) => setFieldValue(name, val),
        onBlur: () => setFieldTouched(name),
        error: errors[name],
        disabled: disabled || isSubmitting,
      })}
    </>
  )
}

export interface FormErrorSummaryProps {
  title?: string
  className?: string
}

/**
 * Accessible alert banner summarizing active validation errors when form submission fails.
 */
export function FormErrorSummary({
  title = 'Please resolve the highlighted fields before continuing.',
  className,
}: FormErrorSummaryProps) {
  const { errors, isSubmitted } = useFormContext()
  const entries = Object.entries(errors).filter(([, msg]) => Boolean(msg))

  if (!isSubmitted || entries.length === 0) return null

  return (
    <Alert variant="error" size="sm" title={title} className={className}>
      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-small">
        {entries.map(([field, message]) => (
          <li key={field}>{message}</li>
        ))}
      </ul>
    </Alert>
  )
}

export interface FormActionsProps extends HTMLAttributes<HTMLDivElement> {
  align?: 'left' | 'right' | 'between'
}

const ALIGN_CLASSES: Record<'left' | 'right' | 'between', string> = {
  left: 'justify-start',
  right: 'justify-end',
  between: 'justify-between',
}

/**
 * Action bar footer for Submit, Reset, and Cancel buttons with top hairline divider.
 */
export function FormActions({
  align = 'right',
  className,
  children,
  ...props
}: FormActionsProps) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-3 border-t border-border-subtle pt-5',
        ALIGN_CLASSES[align],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

/**
 * Form-aware submit button that automatically enters loading state during async submission.
 */
export function FormSubmitButton({
  children = 'Submit',
  loadingText = 'Submitting...',
  variant = 'primary',
  ...props
}: Omit<ButtonProps, 'type'>) {
  const { isSubmitting, disabled } = useFormContext()
  return (
    <Button
      type="submit"
      variant={variant}
      isLoading={isSubmitting}
      loadingText={loadingText}
      disabled={disabled}
      {...props}
    >
      {children}
    </Button>
  )
}

/**
 * Form-aware reset button that clears validation state and restores initial values.
 */
export function FormResetButton({
  children = 'Reset',
  variant = 'outline',
  onClick,
  ...props
}: Omit<ButtonProps, 'type'>) {
  const { isSubmitting, disabled, reset } = useFormContext()
  return (
    <Button
      type="button"
      variant={variant}
      disabled={disabled || isSubmitting}
      onClick={(e) => {
        reset()
        onClick?.(e)
      }}
      {...props}
    >
      {children}
    </Button>
  )
}
