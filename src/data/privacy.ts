import type { Localized } from '@/types'

export interface PrivacySection {
  title: string
  body: string
  link?: {
    label: string
    href: string
  }
}

export interface PrivacyPolicyContent {
  title: string
  label: string
  lastUpdated: string
  closeLabel: string
  sections: readonly PrivacySection[]
}

export const privacyPolicyContent: Localized<PrivacyPolicyContent> = {
  en: {
    title: 'Privacy Policy',
    label: '/// PRIVACY',
    lastUpdated: 'Last updated: November 2026',
    closeLabel: 'Close privacy policy',
    sections: [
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
    ],
  },
  es: {
    title: 'Política de Privacidad',
    label: '/// PRIVACIDAD',
    lastUpdated: 'Última actualización: noviembre de 2026',
    closeLabel: 'Cerrar política de privacidad',
    sections: [
      {
        title: '1. Resumen',
        body: 'Este es el sitio web personal de portafolio de Rocío Madou. No utiliza publicidad, cookies de seguimiento comportamental ni analíticas de terceros.',
      },
      {
        title: '2. Información del formulario de contacto',
        body: 'Al enviar el formulario de contacto, el nombre, el correo electrónico y el mensaje proporcionados se envían a través de un servicio de entrega de correo (Resend) para poder leer y responder tu consulta. Esta información nunca se vende ni se comparte con fines comerciales.',
      },
      {
        title: '3. Protección contra bots y spam (Cloudflare Turnstile)',
        body: 'Para proteger el formulario de contacto contra spam automatizado y abusos sin CAPTCHAs intrusivos, este sitio utiliza Cloudflare Turnstile en modo invisible. Cloudflare procesa señales técnicas del navegador y de la red para verificar las solicitudes de acuerdo con sus términos de privacidad.',
        link: {
          label: 'Anexo de privacidad de Cloudflare Turnstile',
          href: 'https://www.cloudflare.com/en-gb/turnstile-privacy-policy/',
        },
      },
      {
        title: '4. Infraestructura y recursos de terceros',
        body: 'La tipografía se carga desde Google Fonts. Los metadatos de red estándar (como las direcciones IP) pueden ser procesados temporalmente por las capas de alojamiento y seguridad perimetral para limitar la tasa de solicitudes y prevenir abusos.',
      },
      {
        title: '5. Eliminación de datos y consultas',
        body: 'Si enviaste un mensaje y deseas que sea eliminado, o si tienes preguntas sobre cómo se maneja tu información, puedes comunicarte a través del formulario de contacto o por LinkedIn.',
      },
    ],
  },
}
