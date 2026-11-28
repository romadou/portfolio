export interface PrivacySection {
  title: string
  body: string
  link?: {
    label: string
    href: string
  }
}

export const privacyPolicyTitle = 'Privacy Policy'
export const privacyPolicyLabel = '/// PRIVACY'
export const privacyPolicyLastUpdated = 'Last updated: November 2026'
export const privacyPolicyCloseLabel = 'Close privacy policy'

export const privacyPolicySections: readonly PrivacySection[] = [
  {
    title: '1. Overview',
    body: 'This is the personal portfolio website of Rocío Madou. It does not use advertising, behavioral tracking cookies, or third-party analytics.',
  },
  {
    title: '2. Contact Form Information',
    body: 'When you submit the contact form, the name, email address, and message you provide are sent via an email delivery service (Resend) so I can read and reply to your inquiry. This information is never sold or shared for marketing purposes.',
  },
  {
    title: '3. Bot & Spam Protection (Cloudflare Turnstile)',
    body: 'To protect the contact form from automated spam and abuse without intrusive CAPTCHAs, this site uses Cloudflare Turnstile in invisible mode. Cloudflare processes technical browser and network signals to verify requests in accordance with its privacy terms.',
    link: {
      label: 'Cloudflare Turnstile Privacy Addendum',
      href: 'https://www.cloudflare.com/en-gb/turnstile-privacy-policy/',
    },
  },
  {
    title: '4. Infrastructure & Third-Party Resources',
    body: 'Typography is loaded from Google Fonts. Standard network metadata (such as IP addresses) may be processed temporarily by hosting and edge security layers for rate limiting and abuse prevention.',
  },
  {
    title: '5. Data Deletion & Questions',
    body: 'If you have submitted a message and would like it deleted, or if you have questions about how your information is handled, please reach out through the contact form or via LinkedIn.',
  },
]
