import type { ContactChannel, Localized } from '@/types'

export interface ContactFieldConfig {
  id: string
  label: string
  placeholder: string
}

export interface ContactFormFields {
  name: ContactFieldConfig
  email: ContactFieldConfig
  message: ContactFieldConfig
}

export interface ContactMessages {
  validation: string
  invalidEmail: string
  verification: string
  error: string
  success: string
}

export interface ContactContent {
  label: string
  heading: string
  description: string
  availability: string
  channels: readonly ContactChannel[]
  formHeading: string
  formDescription: string
  formFields: ContactFormFields
  submitLabel: string
  submittingLabel: string
  messages: ContactMessages
  privacyPolicyLabel: string
}

export const contactTitleId = 'contact-title'

export const contactContent: Localized<ContactContent> = {
  en: {
    label: '/// GET IN TOUCH',
    heading: "Let's build something together.",
    description:
      "I'm currently exploring senior engineering or FDE opportunities. Whether you're a recruiter with an exciting opening, looking to discuss a system architecture challenge, or just want to say hello, I'd love to connect.",
    availability: 'Full-Time Roles • Remote / Hybrid • Technical Consulting',
    channels: [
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
    ],
    formHeading: 'Start the conversation',
    formDescription:
      'Reach out about open roles, project inquiries, or team collaborations.',
    formFields: {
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
    },
    submitLabel: 'Send message',
    submittingLabel: 'Sending...',
    messages: {
      validation: 'Please complete the marked information.',
      invalidEmail: 'Please enter a valid email address.',
      verification: 'Please complete the verification check.',
      error: 'Something went wrong while sending your message. Please try again.',
      success: "Thanks for reaching out! I'll get back to you soon.",
    },
    privacyPolicyLabel: 'Privacy Policy',
  },
  es: {
    label: '/// PONTE EN CONTACTO',
    heading: 'Construyamos algo juntos.',
    description:
      'Actualmente estoy explorando oportunidades como ingeniero senior o FDE. Ya seas recruiter con una búsqueda interesante, quieras conversar sobre desafíos de arquitectura de un sistema o simplemente saludar, me encantaría conectar.',
    availability: 'Roles Full-Time • Remoto / Híbrido • Consultoría Técnica',
    channels: [
      {
        label: 'LinkedIn',
        handle: '/in/rociomadou',
        description: 'Conecta, ve experiencia completa y trayectoria',
        href: 'https://www.linkedin.com/in/rociomadou',
        icon: 'linkedin',
      },
      {
        label: 'GitHub',
        handle: '@romadou',
        description: 'Explora código, sistemas y proyectos open-source',
        href: 'https://github.com/romadou',
        icon: 'github',
      },
    ],
    formHeading: 'Inicia la conversación',
    formDescription:
      'Escríbeme por oportunidades laborales, consultas de proyectos o colaboraciones.',
    formFields: {
      name: {
        id: 'contact-name',
        label: 'Tu nombre',
        placeholder: 'María García',
      },
      email: {
        id: 'contact-email',
        label: 'Tu correo electrónico',
        placeholder: 'maria@ejemplo.com',
      },
      message: {
        id: 'contact-message',
        label: 'Tu mensaje o resumen del rol',
        placeholder: 'Cuéntame sobre el rol, el proyecto o en qué estás trabajando...',
      },
    },
    submitLabel: 'Enviar mensaje',
    submittingLabel: 'Enviando...',
    messages: {
      validation: 'Por favor, completa los campos marcados.',
      invalidEmail: 'Por favor, ingresa un correo electrónico válido.',
      verification: 'Por favor, completa la verificación de seguridad.',
      error: 'Ocurrió un error al enviar tu mensaje. Por favor, intenta nuevamente.',
      success: '¡Gracias por escribir! Te responderé pronto.',
    },
    privacyPolicyLabel: 'Política de Privacidad',
  },
}
