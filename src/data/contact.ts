import type { ContactChannel } from '@/types'

export const contactTitleId = 'contact-title'
export const contactLabel = '/// GET IN TOUCH'
export const contactHeading = "Let's build something together."
export const contactDescription =
  "I'm currently exploring senior engineering opportunities and impactful technical roles. Whether you're a recruiter with an exciting opening, looking to discuss a system architecture challenge, or just want to say hello, I'd love to connect."
export const contactAvailability = 'Full-Time Roles • Remote / Hybrid • Technical Consulting'

export const contactChannels = [
  {
    label: 'LinkedIn',
    handle: '/in/rociomadou',
    description: 'Connect, view full experience & career history',
    href: 'https://www.linkedin.com/in/rociomadou',
    icon: 'linkedin',
  },
  {
    label: 'GitHub',
    handle: '@romadou',
    description: 'Explore code, systems & open-source',
    href: 'https://github.com/romadou',
    icon: 'github',
  },
] as const satisfies readonly ContactChannel[]

export const contactFormHeading = 'Send a note'
export const contactFormDescription =
  'Reach out about open roles, project inquiries, or team collaborations.'

export const contactFormFields = {
  name: {
    id: 'contact-name',
    label: 'Your Name',
    placeholder: 'Jane Doe',
  },
  email: {
    id: 'contact-email',
    label: 'Your Email',
    placeholder: 'jane@example.com',
  },
  message: {
    id: 'contact-message',
    label: 'Your message or role overview',
    placeholder: "Tell me about the role, project, or what you're working on...",
  },
} as const

export const contactSubmitLabel = 'Send message'
export const contactSubmittingLabel = 'Sending...'
export const contactValidationMessage = 'Please complete the marked information.'
export const contactInvalidEmailMessage = 'Please enter a valid email address.'
export const contactVerificationMessage = 'Please complete the verification check.'
export const contactErrorMessage = 'Something went wrong while sending your message. Please try again.'
export const contactSuccessMessage = "Thanks for reaching out! I'll get back to you soon."
export const contactPrivacyPolicyLabel = 'Privacy Policy'
