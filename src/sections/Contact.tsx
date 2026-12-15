import { useRef, useState, type FormEvent } from 'react'
import { contactContent, contactTitleId } from '@/data/contact'
import PrivacyPolicyModal from '@/components/features/PrivacyPolicyModal'
import TurnstileWidget, { type TurnstileHandle } from '@/components/features/TurnstileWidget'
import Section from '@/components/layout/Section'
import Button from '@/components/ui/Button'
import { ArrowForwardIcon, CodeIcon, SendIcon, ShareIcon, WarningIcon } from '@/components/ui/Icons'
import SectionLabel from '@/components/ui/SectionLabel'
import { useLanguage } from '@/hooks/useLanguage'
import { cn } from '@/utils/cn'

type FormField = 'name' | 'email' | 'message'
type WarningType = 'validation' | 'invalidEmail' | 'verification' | 'error'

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
  const { language } = useLanguage()
  const {
    label,
    heading,
    description,
    availability,
    channels,
    formHeading,
    formDescription,
    formFields,
    submitLabel,
    submittingLabel,
    messages,
    privacyPolicyLabel,
  } = contactContent[language]

  const [formData, setFormData] = useState(initialFormState)
  const turnstileRef = useRef<TurnstileHandle>(null)
  const [invalidFields, setInvalidFields] = useState<Partial<Record<FormField, boolean>>>({})
  const [warningType, setWarningType] = useState<WarningType | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [privacyOpen, setPrivacyOpen] = useState(false)

  const warningMessage = warningType ? messages[warningType] : null

  const handleFieldChange = (field: FormField, value: string) => {
    setSubmitted(false)
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (invalidFields[field]) {
      setInvalidFields((prev) => {
        const next = { ...prev }
        delete next[field]
        if (Object.keys(next).length === 0) {
          setWarningType(null)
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
      setWarningType(
        missingName || missingEmail || missingMessage ? 'validation' : 'invalidEmail',
      )
      return
    }

    setInvalidFields({})
    setWarningType(null)
    setSubmitted(false)

    if (!contactApiUrl) {
      console.error('Missing VITE_API_URL environment variable.')
      setWarningType('error')
      return
    }

    setIsSubmitting(true)

    try {
      let turnstileToken = ''
      if (turnstileSiteKey) {
        try {
          turnstileToken = (await turnstileRef.current?.execute()) ?? ''
        } catch {
          setWarningType('verification')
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
        setWarningType('error')
        return
      }

      setSubmitted(true)
      setFormData(initialFormState)
    } catch {
      setWarningType('error')
    } finally {
      setIsSubmitting(false)
      if (turnstileSiteKey) {
        turnstileRef.current?.reset()
      }
    }
  }

  const getFieldClassName = (field: FormField) =>
    cn(
      'w-full rounded-xl border bg-surface-lowest/75 px-4 py-2.5 text-sm text-foreground placeholder:text-muted/40 transition-colors',
      invalidFields[field]
        ? 'border-error outline-2 outline-offset-4 outline-error focus:border-error'
        : 'border-outline-variant/35 focus:border-rose/60 focus:outline-none',
    )

  return (
    <Section
      id="contact"
      className="mt-20 scroll-mt-24 border-t border-outline-variant/20 py-20"
      labelledBy={contactTitleId}
    >
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
        <div className="flex flex-col justify-between md:col-span-5">
          <div className="mb-5">
            <SectionLabel>{label}</SectionLabel>
            <h2
              id={contactTitleId}
              className="mb-4 mt-0 font-heading text-2xl leading-[1.15] font-semibold tracking-[-0.02em] text-foreground md:text-4xl"
            >
              {heading}
            </h2>
            <p className="mb-4 mt-0 text-sm leading-relaxed text-muted md:text-base">
              {description}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-outline-variant/55 bg-surface/70 px-3.5 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md">
              <span
                className="size-2 shrink-0 animate-pulse rounded-full bg-rose motion-reduce:animate-none"
                aria-hidden="true"
              />
              <span className="font-mono text-xs leading-[1.4] font-medium text-foreground/90">
                {availability}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {channels.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card glow-effect group flex items-center justify-between rounded-2xl p-3.5 no-underline transition-all duration-300 hover:-translate-y-0.5 hover:border-rose/50"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-outline-variant/50 bg-surface-lowest/70 text-foreground/85 transition-colors duration-300 group-hover:border-rose/40 group-hover:bg-rose/10 group-hover:text-rose">
                    {channel.icon === 'linkedin' ? <ShareIcon /> : <CodeIcon />}
                  </div>
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-sm leading-[1.4] font-medium text-foreground transition-colors duration-300 group-hover:text-rose">
                        {channel.label}
                      </span>
                      <span className="font-mono text-xs font-medium text-muted/80">
                        {channel.handle}
                      </span>
                    </div>
                    <p className="m-0 text-xs text-muted">{channel.description}</p>
                  </div>
                </div>
                <ArrowForwardIcon className="shrink-0 text-sm text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-rose" />
              </a>
            ))}
          </div>
        </div>

        <div className="md:col-span-7 md:pl-12">
          <div className="surface-card rounded-2xl p-6 sm:p-7">
            <h3 className="mb-1 mt-0 font-heading text-xl leading-[1.2] font-semibold tracking-[-0.01em] text-foreground md:text-2xl">
              {formHeading}
            </h3>
            <p className="mb-5 mt-0 text-sm text-muted">{formDescription}</p>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3.5">
              <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                <div>
                  <label
                    htmlFor={formFields.name.id}
                    className="mb-1.5 block font-mono text-xs font-medium text-muted"
                  >
                    {formFields.name.label}
                  </label>
                  <input
                    id={formFields.name.id}
                    name="name"
                    type="text"
                    required
                    disabled={isSubmitting}
                    aria-invalid={Boolean(invalidFields.name)}
                    autoComplete="name"
                    placeholder={formFields.name.placeholder}
                    value={formData.name}
                    onChange={(event) => handleFieldChange('name', event.target.value)}
                    className={getFieldClassName('name')}
                  />
                </div>

                <div>
                  <label
                    htmlFor={formFields.email.id}
                    className="mb-1.5 block font-mono text-xs font-medium text-muted"
                  >
                    {formFields.email.label}
                  </label>
                  <input
                    id={formFields.email.id}
                    name="email"
                    type="email"
                    required
                    disabled={isSubmitting}
                    aria-invalid={Boolean(invalidFields.email)}
                    autoComplete="email"
                    placeholder={formFields.email.placeholder}
                    value={formData.email}
                    onChange={(event) => handleFieldChange('email', event.target.value)}
                    className={getFieldClassName('email')}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor={formFields.message.id}
                  className="mb-1.5 block font-mono text-xs font-medium text-muted"
                >
                  {formFields.message.label}
                </label>
                <textarea
                  id={formFields.message.id}
                  name="message"
                  rows={3}
                  required
                  disabled={isSubmitting}
                  aria-invalid={Boolean(invalidFields.message)}
                  placeholder={formFields.message.placeholder}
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
                  className="m-0 flex items-center gap-2 rounded-xl border border-error/40 bg-error/10 px-3.5 py-2.5 font-mono text-xs text-error"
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
                    <span>{isSubmitting ? submittingLabel : submitLabel}</span>
                    <SendIcon className="text-sm" />
                  </Button>
                  {submitted && (
                    <p role="status" className="m-0 font-mono text-xs text-rose">
                      {messages.success}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setPrivacyOpen(true)}
                  className="ml-auto self-end cursor-pointer border-0 bg-transparent p-0 text-xs text-muted/80 underline decoration-outline-variant/60 underline-offset-2 transition-colors hover:text-rose hover:decoration-rose"
                >
                  {privacyPolicyLabel}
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
