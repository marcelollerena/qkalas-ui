# Página principal Specification

## Overview

Landing page B2B en español de QKALA'S construida en una sola página con scroll continuo. Su trabajo es construir confianza institucional (30 años, calidad certificada, abastecimiento nacional) y convertir visitantes empresariales en leads comerciales a través del formulario de solicitud. No es un sitio de ecommerce. La sección contiene diez bloques apilados conectados por la navegación de anclas que provee el shell.

## User Flows

- Un comprador empresarial llega al hero, identifica que QKALA'S es un proveedor lácteo B2B con 30 años de trayectoria, lee la frase de marca y hace clic en "Solicitar información comercial" para llegar al formulario (#contacto).
- Un comprador escéptico revisa los bloques de trayectoria, propuesta de valor, calidad y certificaciones, y "Por qué elegir QKALA'S" antes de bajar al formulario y enviar su solicitud.
- Un distribuidor mayorista revisa el catálogo de productos, identifica las presentaciones disponibles (5 / 3 / 1 / 0.5 kg y 0.2 kg para mozzarella), confirma la etiqueta "Empaque al vacío" y solicita información comercial.
- Un visitante HORECA (hotel, restaurante, cafetería), panadería, catering o supermercado revisa el bloque "Atendemos empresas, distribuidores e instituciones" para confirmar que su canal está cubierto antes de solicitar contacto.
- Un comprador en móvil abre el menú hamburguesa del shell, hace tap en "Productos", revisa la oferta y vuelve al CTA del header para llegar al formulario.
- Un visitante envía el formulario y ve un mensaje de éxito en español. Si hay un error, ve el mensaje de error y puede reintentar sin perder los datos del formulario.

## UI Requirements

- Bloque 1 — Hero (id: `#inicio`): badge "30 años de trayectoria" con punto emerald, título serif "Quesos QKALA'S, tradición en cada bocado" (Fraunces), subtítulo institucional B2B, CTA primario "Solicitar información comercial" + CTA secundario "Ver productos", composición visual lateral (placeholder ilustrativo de producto + textura tipográfica).
- Bloque 2 — Trayectoria (id: `#nosotros`): título "30 años construyendo confianza en el mercado lácteo", copy institucional, 4 stat cards (Años en el mercado, Categorías de producto, Canales atendidos, Cobertura), lista de 4 pilares (Empresa formal, Equipo comprometido, Bienestar y salud, Responsabilidad ambiental).
- Bloque 3 — Propuesta de valor: 3 tarjetas (Garantía de continuidad, Productos estandarizados y certificados, Tradición y naturalidad) con icono lucide, título y descripción.
- Bloque 4 — Productos (id: `#productos`): título "Productos lácteos para empresas y canales de distribución", chips de categoría (Quesos madurados, Mozzarella, Mantequilla), grid de 9 product cards en orden de prioridad comercial. Cada card: nombre, categoría, descripción institucional breve, badges de presentación (kg), etiqueta "Empaque al vacío". Sin precios. CTA "Solicitar información comercial" al pie del bloque.
- Bloque 5 — Clientes empresariales (id: `#clientes-empresariales`): título "Atendemos empresas, distribuidores e instituciones", copy institucional, grid de 11 tarjetas pequeñas con icono lucide + nombre del canal: Canal moderno, Distribuidores mayoristas, Instituciones, Hoteles, Restaurantes, Cafeterías, Supermercados, Minimarkets, Panaderías, Catering, Canales de distribución.
- Bloque 6 — Calidad y certificaciones (id: `#calidad`): título "Calidad respaldada por procesos seguros y certificados", copy institucional, subgrid de 4 procesos (Selección de materia prima, Producción controlada, Empaque al vacío, Trazabilidad), área editorial con 4 placeholders de certificaciones (logo placeholder + nombre + descripción breve). El área de certificaciones se ve poblada con sellos genéricos cuando los oficiales no estén disponibles.
- Bloque 7 — Cobertura y abastecimiento (id: `#abastecimiento`, no en el nav principal): título "Abastecimiento para empresas a nivel nacional", panel visual con regiones (norte / centro / sur / oriente / Lima Metropolitana), lista de zonas de influencia y 3 métricas (atención nacional, pedidos recurrentes, logística refrigerada cuando aplica).
- Bloque 8 — Por qué elegir QKALA'S: título "¿Por qué elegir QKALA'S como proveedor?", 4 razones (Trayectoria comprobada, Productos certificados y estandarizados, Abastecimiento confiable, Tradición en cada producto) en formato lista numerada con índice serif y subtítulo + descripción.
- Bloque 9 — CTA intermedio: banda completa con titular institucional, subtítulo y botón "Solicitar información comercial" repetido.
- Bloque 10 — Formulario de solicitud comercial (id: `#contacto`): título "Solicita información comercial", subtítulo, formulario en dos columnas (md+) con cuatro campos requeridos (Nombre completo, Empresa, Teléfono / WhatsApp, Correo electrónico) y un Mensaje adicional opcional (textarea), checkbox de aceptación de política de privacidad, CTA "Enviar solicitud comercial", estados visibles (idle / enviando / éxito / error) con los mensajes verbatim del PRD §10.10. Mantenemos el formulario corto a propósito: el equipo comercial completa el resto del perfil en la llamada de seguimiento.
- Todo el copy en español, tono B2B profesional, institucional. Nunca lenguaje de consumo.
- Aplicar design tokens: amber (primary CTA y acentos), emerald (acento natural puntual), stone (neutros). Fraunces para encabezados y números destacados; Inter para body, labels, CTAs.
- Soporte completo light + dark mode usando variantes `dark:`.
- Responsive: stack en mobile, dos columnas en md, tres a cuatro en lg+. Tipografía fluida.
- Componentes props-based. La vista exportable principal es `LandingPage.tsx` y recibe `{ data, onSubmit }`. El preview wrapper `PaginaPrincipal.tsx` importa `data.json` y lo pasa por props.
- Sub-componentes en `src/sections/pagina-principal/components/`: Hero, ExperienceBlock, ValueProposition, ProductCatalog, ProductCard, BusinessClients, QualityCertifications, NationalCoverage, WhyChooseUs, CtaBanner, CommercialRequestForm.
- Sin nav chrome dentro de la sección. El shell aporta header sticky y footer corporativo.

## Configuration

- shell: true
