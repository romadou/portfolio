import { useRef, useState, type FormEvent } from 'react'
import {
  contactAvailability,
  contactChannels,
  contactDescription,
  contactErrorMessage,
  contactFormDescription,
  contactFormFields,
  contactFormHeading,
  contactHeading,
  contactInvalidEmailMessage,
  contactLabel,
  contactPrivacyPolicyLabel,
  contactSubmitLabel,
  contactSubmittingLabel,
  contactSuccessMessage,
  contactTitleId,
  contactValidationMessage,
  contactVerificationMessage,
} from '@/data/contact'
import PrivacyPolicyModal from '@/components/features/PrivacyPolicyModal'
import TurnstileWidget, { type TurnstileHandle } from '@/components/features/TurnstileWidget'
import Section from '@/components/layout/Section'
import Button from '@/components/ui/Button'
import { ArrowForwardIcon, CodeIcon, SendIcon, ShareIcon, WarningIcon } from '@/components/ui/Icons'
import SectionLabel from '@/components/ui/SectionLabel'
import { cn } from '@/utils/cn'

type FormField = 'name' | 'email' | 'message'

const initialFormState: Record<FormField, string> = {
  name: '',
  email: '',
  message: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const apiBaseUrl = (import.meta.env.VITE_API_URL?.trim() ?? '').replace(/\/+$/, '')
const contactApiUrl = apiBaseUrl ? `${apiBaseUrl}/email` : ''
const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY?.trim() ?? ''

export default function Contact() {
  const [formData, setFormData] = useState(initialFormState)
  const turnstileRef = useRef<TurnstileHandle>(null)
  const [invalidFields, setInvalidFields] = useState<Partial<Record<FormField, boolean>>>({})
  const [warningMessage, setWarningMessage] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [privacyOpen, setPrivacyOpen] = useState(false)

  const handleFieldChange = (field: FormField, value: string) => {
    setSubmitted(false)
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (invalidFields[field]) {
      setInvalidFields((prev) => {
        const next = { ...prev }
        delete next[field]
        if (Object.keys(next).length === 0) {
          setWarningMessage(null)
        }
        return next
      })
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmitting) return

    const missingName = !formData.name.trim()
    const missingEmail = !formData.email.trim()
    const invalidEmail = !missingEmail && !emailPattern.test(formData.email.trim())
    const missingMessage = !formData.message.trim()

    const nextInvalid: Partial<Record<FormField, boolean>> = {}
    if (missingName) nextInvalid.name = true
    if (missingEmail || invalidEmail) nextInvalid.email = true
    if (missingMessage) nextInvalid.message = true

    if (Object.keys(nextInvalid).length > 0) {
      setSubmitted(false)
      setInvalidFields(nextInvalid)
      setWarningMessage(
        missingName || missingEmail || missingMessage
          ? contactValidationMessage
          : contactInvalidEmailMessage,
      )
      return
    }

    setInvalidFields({})
    setWarningMessage(null)
    setSubmitted(false)

    if (!contactApiUrl) {
      console.error('Missing VITE_API_URL environment variable.')
      setWarningMessage(contactErrorMessage)
      return
    }

    setIsSubmitting(true)

    try {
      let turnstileToken = ''
      if (turnstileSiteKey) {
        try {
          turnstileToken = (await turnstileRef.current?.execute()) ?? ''
        } catch {
          setWarningMessage(contactVerificationMessage)
          return
        }
      }

      const response = await fetch(contactApiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          turnstileToken,
        }),
      })

      if (!response.ok) {
        setWarningMessage(contactErrorMessage)
        return
      }

      setSubmitted(true)
      setFormData(initialFormState)
    } catch {
      setWarningMessage(contactErrorMessage)
    } finally {
      setIsSubmitting(false)
      if (turnstileSiteKey) {
        turnstileRef.current?.reset()
      }
    }
  }

  const getFieldClassName = (field: FormField) =>
    cn(
      'w-full rounded-xs border bg-surface-raised/70 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/40 transition-colors',
      invalidFields[field]
        ? 'border-error outline-2 outline-offset-4 outline-error focus:border-error'
        : 'border-outline-variant/30 focus:border-rose/60 focus:outline-none',
    )

  return (
    <Section
      id="contact"
      className="mt-20 scroll-mt-[72px] border-t border-outline-variant/20 py-20"
      labelledBy={contactTitleId}
    >
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
        <div className="flex flex-col justify-between md:col-span-5">
          <div className="mb-5">
            <SectionLabel>{contactLabel}</SectionLabel>
            <h2
              id={contactTitleId}
              className="mb-4 mt-0 font-heading text-2xl leading-[1.2] font-semibold text-foreground md:text-[32px] md:tracking-[-0.01em]"
            >
              {contactHeading}
            </h2>
            <p className="mb-4 mt-0 text-sm leading-relaxed text-muted md:text-base">
              {contactDescription}
            </p>
            <div className="hairline inline-flex items-center gap-2 rounded-xl border border-rose/30 bg-surface-variant/30 px-3 py-1 backdrop-blur-sm">
              <span className="size-2 shrink-0 animate-pulse rounded-full bg-rose" aria-hidden="true" />
              <span className="font-mono text-xs leading-[1.4] font-medium text-rose">
                {contactAvailability}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {contactChannels.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hairline glow-effect group flex items-center justify-between rounded-sm border border-outline-variant/30 bg-background/50 p-3 no-underline backdrop-blur-md transition-all duration-300 hover:border-rose/50"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-rose/20 bg-surface-variant/30 text-rose">
                    {channel.icon === 'linkedin' ? <ShareIcon /> : <CodeIcon />}
                  </div>
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-sm leading-[1.4] font-medium text-foreground transition-colors duration-300 group-hover:text-rose">
                        {channel.label}
                      </span>
                      <span className="font-mono text-xs font-medium text-rose opacity-80">
                        {channel.handle}
                      </span>
                    </div>
                    <p className="m-0 text-xs text-muted">{channel.description}</p>
                  </div>
                </div>
                <ArrowForwardIcon className="shrink-0 text-sm text-rose transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            ))}
          </div>
        </div>

        <div className="md:col-span-7 md:pl-12">
          <div className="hairline rounded-sm border border-outline-variant/30 bg-background/60 p-6 backdrop-blur-md">
            <h3 className="mb-1 mt-0 font-heading text-xl leading-[1.2] font-semibold text-foreground md:text-2xl md:tracking-[-0.01em]">
              {contactFormHeading}
            </h3>
            <p className="mb-5 mt-0 text-sm text-muted">{contactFormDescription}</p>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3.5">
              <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                <div>
                  <label
                    htmlFor={contactFormFields.name.id}
                    className="mb-1.5 block font-mono text-xs font-medium text-rose"
                  >
                    {contactFormFields.name.label}
                  </label>
                  <input
                    id={contactFormFields.name.id}
                    name="name"
                    type="text"
                    required
                    disabled={isSubmitting}
                    aria-invalid={Boolean(invalidFields.name)}
                    autoComplete="name"
                    placeholder={contactFormFields.name.placeholder}
                    value={formData.name}
                    onChange={(event) => handleFieldChange('name', event.target.value)}
                    className={getFieldClassName('name')}
                  />
                </div>

                <div>
                  <label
                    htmlFor={contactFormFields.email.id}
                    className="mb-1.5 block font-mono text-xs font-medium text-rose"
                  >
                    {contactFormFields.email.label}
                  </label>
                  <input
                    id={contactFormFields.email.id}
                    name="email"
                    type="email"
                    required
                    disabled={isSubmitting}
                    aria-invalid={Boolean(invalidFields.email)}
                    autoComplete="email"
                    placeholder={contactFormFields.email.placeholder}
                    value={formData.email}
                    onChange={(event) => handleFieldChange('email', event.target.value)}
                    className={getFieldClassName('email')}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor={contactFormFields.message.id}
                  className="mb-1.5 block font-mono text-xs font-medium text-rose"
                >
                  {contactFormFields.message.label}
                </label>
                <textarea
                  id={contactFormFields.message.id}
                  name="message"
                  rows={3}
                  required
                  disabled={isSubmitting}
                  aria-invalid={Boolean(invalidFields.message)}
                  placeholder={contactFormFields.message.placeholder}
                  value={formData.message}
                  onChange={(event) => handleFieldChange('message', event.target.value)}
                  className={cn(getFieldClassName('message'), 'resize-none')}
                />
              </div>

              {turnstileSiteKey && (
                <TurnstileWidget ref={turnstileRef} siteKey={turnstileSiteKey} />
              )}

              {warningMessage && (
                <p
                  role="alert"
                  className="m-0 flex items-center gap-2 rounded-xs border border-error/40 bg-error/10 px-3 py-2 font-mono text-xs text-error"
                >
                  <WarningIcon className="shrink-0" />
                  <span>{warningMessage}</span>
                </p>
              )}

              <div className="mt-1 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-4">
                  <Button
                    variant="solid"
                    type="submit"
                    disabled={isSubmitting}
                    className="self-start px-6 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span>{isSubmitting ? contactSubmittingLabel : contactSubmitLabel}</span>
                    <SendIcon className="text-sm" />
                  </Button>
                  {submitted && (
                    <p role="status" className="m-0 font-mono text-xs text-rose">
                      {contactSuccessMessage}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setPrivacyOpen(true)}
                  className="ml-auto self-end cursor-pointer border-0 bg-transparent p-0 text-xs text-muted/80 underline decoration-outline-variant/60 underline-offset-2 transition-colors hover:text-rose hover:decoration-rose"
                >
                  {contactPrivacyPolicyLabel}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <PrivacyPolicyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </Section>
  )
}
