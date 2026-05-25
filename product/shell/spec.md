# Application Shell Specification

## Overview

QKALA'S es un sitio B2B de una sola página. El shell aporta el envoltorio institucional persistente alrededor del contenido de la landing: un header sticky con la marca, la navegación por anclas y el CTA comercial principal, y un footer corporativo con razón social, contacto y enlaces de pie. El shell no implementa autenticación, menú de usuario ni navegación entre rutas — la página se navega por scroll y anclajes internos.

## Navigation Structure

- Inicio → #inicio
- Nosotros → #nosotros
- Productos → #productos
- Calidad → #calidad
- Clientes empresariales → #clientes-empresariales
- Contacto → #contacto

## User Menu

N/A — Esta es una landing page pública. No hay autenticación, perfil ni menú de usuario. En lugar de un menú de usuario, el header expone un CTA primario "Solicitar información comercial" que ancla al formulario (#contacto).

## Layout Pattern

Top navigation (header sticky) + contenido principal a ancho completo + footer corporativo. Header con fondo translúcido cuando se encuentra sobre el hero y opaco con backdrop blur cuando el usuario hace scroll. Footer oscuro (stone-950) con texto cálido (cream/stone-100) para dar peso institucional al final de la página.

## Responsive Behavior

- **Desktop (lg ≥ 1024px):** Logo + badge "30 años" + las 6 anclas en línea + CTA "Solicitar información comercial" visibles en el header. Footer en 4 columnas (marca, navegación, contacto, redes).
- **Tablet (md 768–1023px):** Logo + CTA visibles. Las anclas se colapsan en un botón hamburguesa que abre un panel lateral. Footer en 2 columnas.
- **Mobile (< 768px):** Solo logo + hamburguesa visibles. CTA se muestra prominente dentro del panel hamburguesa. Footer en una sola columna apilada.

## Design Notes

- **Tipografía:** Fraunces para el logotipo y los encabezados; Inter para enlaces de navegación, CTA y texto del footer.
- **Color:** Amber para el CTA primario y el subrayado activo del hover. Stone para neutros (fondo header translúcido sobre stone-50, footer stone-950). Emerald usado como acento puntual (punto decorativo junto al logo, hover sutil).
- **Modo oscuro:** Header y footer soportan `dark:` variants completos. Header en dark: stone-950/60 translúcido; footer en dark: stone-950 con texto stone-100.
- **Accesibilidad:** Labels Spanish para `aria-label` ("Abrir menú", "Cerrar menú", "Ir a inicio"). Foco visible en todos los interactivos. Contraste WCAG AA o superior.
- **Sin chrome de app:** No notifications, no avatar, no settings. Esta es una experiencia de marketing/conversión, no un dashboard.
