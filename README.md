# Horizon Vertex · Landing Page

Sitio web institucional de **Horizon Vortex**, consultoría empresarial y tecnológica con base en **Playa del Carmen, Quintana Roo, México**.

La landing presenta los servicios de la firma, responde las dudas más comunes y captura solicitudes de diagnóstico sin costo.

---

## Contenido

- [Secciones de la página](#secciones-de-la-página)
- [Stack](#stack)
- [Requisitos](#requisitos)
- [Instalación y scripts](#instalación-y-scripts)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Configuración del formulario](#configuración-del-formulario)
- [Cómo editar el contenido](#cómo-editar-el-contenido)
- [Tema y estilos](#tema-y-estilos)
- [Accesibilidad](#accesibilidad)
- [Despliegue](#despliegue)
- [Pendientes](#pendientes)
- [Contacto](#contacto)

---

## Secciones de la página

| Sección                  | Ancla          | Descripción                                                                 |
| ------------------------ | -------------- | --------------------------------------------------------------------------- |
| Hero                     | `#inicio`      | Propuesta de valor e ilustración SVG animada (proceso, sistema, indicador). |
| Servicios                | `#servicios`   | Tres líneas de consultoría, con enlace directo al formulario.               |
| FAQ                      | `#faq`         | Preguntas frecuentes en acordeón animado.                                   |
| Solicitud de diagnóstico | `#diagnostico` | Formulario con validación y envío a un endpoint.                            |
| Contacto                 | `#contacto`    | Llamado a la acción con botón de diagnóstico y WhatsApp.                    |

### Servicios

1. **A · Optimización administrativa y operativa**: análisis de procesos, identificación de ineficiencias, estandarización de procedimientos, mejora de metodologías de trabajo.
2. **B · Transformación digital y sistemas tecnológicos**: diagnóstico tecnológico, implementación de sistemas, automatización de procesos, integración de herramientas digitales, mejora de flujos de información.
3. **C · Planeación y gestión empresarial**: planeación estratégica, gestión de proyectos, control administrativo, seguimiento de indicadores, evaluación de oportunidades de crecimiento.

Al hacer clic en un servicio, la página baja al formulario y **preselecciona** esa área de interés.

---

## Stack

- [React](https://react.dev/) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/) para estilos
- [Font Awesome](https://fontawesome.com/) (`@fortawesome/react-fontawesome`) para iconografía
- SVG con animaciones CSS en el hero
- Formulario con validación manual y envío por `fetch` (sin dependencias extra)

> Ajusta esta lista si el proyecto usa un bundler o framework específico (Vite, Next.js, TanStack Start, etc.).

---

## Requisitos

- Node.js 18 o superior
- npm, pnpm o yarn

---

## Instalación y scripts

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build de producción
npm run build

# Vista previa del build
npm run preview
```

---

## Estructura del proyecto

```
src/
├── App.tsx                  # Compone las secciones y comparte el servicio elegido
├── Hero.tsx                 # Hero con SVG animado
├── Services.tsx             # Lista de servicios (exporta el arreglo `services`)
├── Faq.tsx                  # Acordeón de preguntas frecuentes
├── DiagnosticForm.tsx       # Formulario de solicitud de diagnóstico
├── Contact.tsx              # Banner de contacto + WhatsApp
└── components/
    └── SectionHead.tsx      # Encabezado reutilizable de sección
```

> Los nombres de archivo pueden variar según tu proyecto; esta es la organización recomendada.

---

## Configuración del formulario

El formulario envía un `POST` con JSON a la URL definida en `ENDPOINT`, dentro de `DiagnosticForm.tsx`:

```ts
const ENDPOINT = "https://formspree.io/f/TU_ID";
```

Opciones compatibles: [Formspree](https://formspree.io/), [Web3Forms](https://web3forms.com/) o tu propia API.

Campos enviados:

| Campo     | Obligatorio | Notas                                   |
| --------- | ----------- | --------------------------------------- |
| `name`    | Sí          | Mínimo 2 caracteres                     |
| `company` | Sí          | Mínimo 2 caracteres                     |
| `email`   | Sí          | Formato de correo válido                |
| `phone`   | No          |                                         |
| `service` | Sí          | Título del servicio o "No estoy seguro" |
| `message` | Sí          | Mínimo 10 caracteres                    |

Incluye un **honeypot** (`website`) como filtro básico contra bots.

---

## Cómo editar el contenido

**Servicios.** Edita el arreglo `services` en `Services.tsx`. El formulario lee ese mismo arreglo para llenar el selector, así que no hay que duplicar títulos.

```ts
{
  letter: "A",
  icon: faDiagramProject,
  title: "Optimización administrativa y operativa",
  audience: "Para empresas cuyos procesos dependen de la costumbre más que de un método.",
  items: ["Análisis de procesos", "..."],
}
```

**Preguntas frecuentes.** Edita el arreglo `faqs` en `Faq.tsx` (pares `[pregunta, respuesta]`).

**WhatsApp.** El enlace está en `Contact.tsx`. Puedes prellenar el mensaje:

```
https://wa.me/529841173386?text=Hola%2C%20me%20interesa%20un%20diagn%C3%B3stico
```

---

## Tema y estilos

El diseño usa tokens de color definidos en la configuración de Tailwind:

| Token                          | Uso                                 |
| ------------------------------ | ----------------------------------- |
| `ink` / `ink-foreground`       | Fondo oscuro del banner de contacto |
| `accent` / `accent-foreground` | Botones principales y detalles      |
| `guinda`                       | Iconos y estados hover              |
| `secondary`                    | Fondo de secciones alternas         |
| `muted-foreground`             | Bordes y textos secundarios         |

Tipografía: sans-serif geométrica para títulos y cuerpo, y una **serif cursiva** (`font-serif italic`) para la numeración de servicios. Define la serif en el tema para que no caiga en la del sistema.

---

## Accesibilidad

- Navegación por teclado en acordeón, filas de servicios y formulario.
- Atributos ARIA en el acordeón (`aria-expanded`, `aria-controls`) y en los errores del formulario (`aria-invalid`, `aria-describedby`).
- Animaciones desactivadas con `prefers-reduced-motion`.
- Elementos decorativos (SVG, iconos) marcados con `aria-hidden`.

---

## Despliegue

El resultado de `npm run build` es un sitio estático que puede publicarse en Vercel, Netlify, Cloudflare Pages o GitHub Pages.

Antes de publicar:

- [ ] Configurar el `ENDPOINT` real del formulario.
- [ ] Verificar que cada `id` de sección sea único (`servicios`, `faq`, `diagnostico`, `contacto`).
- [ ] Agregar título, descripción y Open Graph en el `<head>`.
- [ ] Añadir favicon y metadatos de marca.
- [ ] Revisar la consistencia de tratamiento ("tú" o "usted") en todos los textos.

---

## Pendientes

- Datos estructurados `FAQPage` (JSON-LD) para SEO.
- Animaciones de entrada al hacer scroll.
- Política de privacidad / aviso de privacidad enlazado desde el formulario.
- Analítica (por ejemplo, Plausible o Google Analytics).

---

## Contacto

**Horizon Vortex** · Consultoría empresarial y tecnológica
Playa del Carmen, Quintana Roo, México
WhatsApp: [+52 984 117 3386](https://wa.me/529841173386)

---

© Horizon Vortex. Todos los derechos reservados.
