import { useState } from 'react'
import {
  Checkbox,
  DatePicker,
  Form,
  FormActions,
  FormErrorSummary,
  FormField,
  FormResetButton,
  FormRow,
  FormSection,
  FormSubmitButton,
  Input,
  RadioGroup,
  Select,
  Switch,
  Textarea,
  useToast,
  type FormLayoutVariant,
} from '@/components/ui'
import { OptionChipGroup, ShowcaseBlock } from './ShowcaseBlock'

export function FormDoc() {
  const [variant, setVariant] = useState<FormLayoutVariant>('surface')
  const [disabled, setDisabled] = useState(false)
  const { toast } = useToast()

  const code = `<Form
  variant="${variant}"${disabled ? '\n  disabled' : ''}
  initialValues={{
    projectName: '',
    ownerEmail: '',
    environment: 'production',
    launchDate: undefined,
    visibility: 'private',
    notifications: true,
    notes: '',
    acceptTerms: false,
  }}
  onSubmit={async (values) => {
    await saveWorkspace(values)
  }}
>
  <FormErrorSummary />
  <FormSection title="Project Details" description="Configure your Nila UI workspace." bordered>
    <FormRow columns={2}>
      <FormField name="projectName" rules={{ required: 'Project name is required.' }}>
        {(field) => (
          <Input
            label="Project Name"
            placeholder="Nila Workspace"
            value={String(field.value ?? '')}
            onChange={(e) => field.onChange(e.target.value)}
            onBlur={field.onBlur}
            error={field.error}
            disabled={field.disabled}
            required
          />
        )}
      </FormField>
      <FormField
        name="ownerEmail"
        rules={{
          required: 'Owner email is required.',
          pattern: { value: /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/, message: 'Enter a valid email.' },
        }}
      >
        {(field) => (
          <Input
            label="Owner Email"
            type="email"
            placeholder="team@nila.ui"
            value={String(field.value ?? '')}
            onChange={(e) => field.onChange(e.target.value)}
            onBlur={field.onBlur}
            error={field.error}
            disabled={field.disabled}
            required
          />
        )}
      </FormField>
    </FormRow>
  </FormSection>

  <FormActions align="between">
    <FormResetButton>Reset</FormResetButton>
    <FormSubmitButton loadingText="Creating...">Create Workspace</FormSubmitButton>
  </FormActions>
</Form>`

  return (
    <ShowcaseBlock
      title="Interactive Workspace Form"
      description="Complete validated form combining FormSection, FormRow, FormField, FormErrorSummary, FormActions, and Nila UI controls."
      code={code}
      previewClassName="block"
      controls={
        <>
          <OptionChipGroup
            label="Layout Variant"
            value={variant}
            options={['surface', 'plain'] as const}
            onChange={setVariant}
          />
          <div className="pt-1">
            <Switch size="sm" label="Disable entire form" checked={disabled} onCheckedChange={setDisabled} />
          </div>
        </>
      }
    >
      <div className="mx-auto w-full max-w-2xl">
        <Form
          variant={variant}
          disabled={disabled}
          initialValues={{
            projectName: '',
            ownerEmail: '',
            environment: 'production',
            launchDate: undefined as Date | undefined,
            visibility: 'private',
            notifications: true,
            notes: '',
            acceptTerms: false,
          }}
          onSubmit={async (values) => {
            await new Promise((resolve) => window.setTimeout(resolve, 600))
            toast({
              title: 'Workspace created',
              description: `${values.projectName} (${values.environment}) is ready.`,
              variant: 'success',
            })
          }}
        >
          <FormErrorSummary />

          <FormSection
            title="Project Details"
            description="Configure your Nila UI workspace identity and owner contact."
            bordered
          >
            <FormRow columns={2}>
              <FormField<string>
                name="projectName"
                rules={{
                  required: 'Project name is required.',
                  minLength: { value: 3, message: 'Project name must be at least 3 characters.' },
                }}
              >
                {(field) => (
                  <Input
                    label="Project Name"
                    placeholder="Nila Workspace"
                    value={field.value ?? ''}
                    onChange={(e) => field.onChange(e.target.value)}
                    onBlur={field.onBlur}
                    error={field.error}
                    disabled={field.disabled}
                    required
                  />
                )}
              </FormField>

              <FormField<string>
                name="ownerEmail"
                rules={{
                  required: 'Owner email is required.',
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Enter a valid email address.',
                  },
                }}
              >
                {(field) => (
                  <Input
                    label="Owner Email"
                    type="email"
                    placeholder="team@nila.ui"
                    value={field.value ?? ''}
                    onChange={(e) => field.onChange(e.target.value)}
                    onBlur={field.onBlur}
                    error={field.error}
                    disabled={field.disabled}
                    required
                  />
                )}
              </FormField>
            </FormRow>

            <FormRow columns={2}>
              <FormField<string> name="environment">
                {(field) => (
                  <Select
                    label="Environment"
                    value={field.value ?? 'production'}
                    onChange={(val) => field.onChange(val)}
                    disabled={field.disabled}
                    options={[
                      { value: 'production', label: 'Production' },
                      { value: 'staging', label: 'Staging' },
                      { value: 'preview', label: 'Preview' },
                    ]}
                  />
                )}
              </FormField>

              <FormField<Date | undefined> name="launchDate">
                {(field) => (
                  <DatePicker
                    label="Target Launch Date"
                    value={field.value}
                    onChange={(date) => field.onChange(date)}
                    disabled={field.disabled}
                  />
                )}
              </FormField>
            </FormRow>
          </FormSection>

          <FormSection
            title="Access & Preferences"
            description="Control repository visibility, notifications, and workspace notes."
          >
            <FormField<string> name="visibility">
              {(field) => (
                <RadioGroup
                  label="Workspace Visibility"
                  orientation="horizontal"
                  value={field.value ?? 'private'}
                  onValueChange={(val) => field.onChange(val)}
                  disabled={field.disabled}
                  options={[
                    { value: 'private', label: 'Private' },
                    { value: 'team', label: 'Organization' },
                    { value: 'public', label: 'Public' },
                  ]}
                />
              )}
            </FormField>

            <FormField<string> name="notes">
              {(field) => (
                <Textarea
                  label="Release Notes"
                  placeholder="Optional summary for your team..."
                  value={field.value ?? ''}
                  onChange={(e) => field.onChange(e.target.value)}
                  onBlur={field.onBlur}
                  disabled={field.disabled}
                  maxLength={200}
                  showCount
                />
              )}
            </FormField>

            <FormField<boolean> name="notifications">
              {(field) => (
                <Switch
                  label="Enable deployment alerts"
                  description="Send toast and email notifications on publish."
                  checked={Boolean(field.value)}
                  onCheckedChange={(checked) => field.onChange(checked)}
                  disabled={field.disabled}
                />
              )}
            </FormField>

            <FormField<boolean>
              name="acceptTerms"
              rules={{ required: 'Please confirm workspace terms before creating.' }}
            >
              {(field) => (
                <Checkbox
                  label="I confirm workspace permissions and billing terms"
                  checked={Boolean(field.value)}
                  onChange={(e) => field.onChange(e.target.checked)}
                  error={field.error}
                  disabled={field.disabled}
                />
              )}
            </FormField>
          </FormSection>

          <FormActions align="between">
            <FormResetButton>Reset</FormResetButton>
            <FormSubmitButton loadingText="Creating...">Create Workspace</FormSubmitButton>
          </FormActions>
        </Form>
      </div>
    </ShowcaseBlock>
  )
}
