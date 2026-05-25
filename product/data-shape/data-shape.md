# Data Shape

## Entities

### Producto
Representa un producto lácteo del catálogo de QKALA'S (un queso madurado, mozzarella o mantequilla). Es la unidad comercial visible para los clientes empresariales: tiene un nombre, una categoría, una descripción breve orientada al canal B2B, una imagen, las presentaciones empresariales disponibles, el indicador de empaque al vacío y un orden de prioridad comercial que define cómo se exhibe en el catálogo.

### CategoriaProducto
Agrupación de productos según familia comercial. QKALA'S ofrece tres categorías: "Quesos madurados", "Mozzarella" y "Mantequilla". Cada categoría tiene una descripción institucional que ayuda al comprador a entender el rango de productos antes de profundizar.

### PresentacionComercial
Formato y peso en que un producto se vende a canales empresariales (5 kg, 3 kg, 1 kg, 0.5 kg y 0.2 kg en el caso de la mozzarella). Todas las presentaciones se ofrecen empacadas al vacío, y este atributo se muestra de forma visible para reforzar la confianza en la conservación y trazabilidad.

### TipoCliente
Canal o tipo de empresa al que QKALA'S sirve como proveedor lácteo: canal moderno, distribuidores mayoristas, instituciones, hoteles, restaurantes, cafeterías, supermercados, minimarkets, panaderías, catering y canales de distribución. Se usa para mostrar en la sección de clientes empresariales los canales atendidos. No se captura en el formulario corto: el equipo comercial lo identifica en la llamada de seguimiento.

### Certificacion
Sello, certificación o reconocimiento de calidad de los procesos productivos de QKALA'S. Incluye nombre, descripción institucional y logo. La entidad está pensada para ser editable: durante la primera implementación puede mostrarse con sellos genéricos y reemplazarse con los logos oficiales cuando estén disponibles.

### SolicitudComercial
Representa el lead capturado a través del formulario de solicitud comercial. Contiene únicamente los datos de contacto del cliente: nombre completo, empresa, teléfono / WhatsApp, correo electrónico y un mensaje adicional opcional. Es la unidad de conversión principal de la landing page y se enviará al canal comercial definido por QKALA'S (correo, CRM o WhatsApp); el resto del perfil (canal, producto, volumen, frecuencia) lo recoge el equipo comercial en la llamada de seguimiento.

## Relationships

- Un Producto pertenece a una CategoriaProducto.
- Una CategoriaProducto tiene muchos Productos.
- Un Producto tiene muchas PresentacionesComerciales (5 kg, 3 kg, 1 kg, 0.5 kg, y 0.2 kg solo para mozzarella).
- Una SolicitudComercial no referencia directamente un TipoCliente ni un Producto desde el formulario; esa información se completa en la llamada comercial de seguimiento.
- Las Certificaciones no están vinculadas a un Producto específico; aplican de manera institucional a todos los procesos productivos de QKALA'S.
