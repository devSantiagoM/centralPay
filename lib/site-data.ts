/**
 * Contenido central del sitio de presentación de CentralPay.
 * Todo el texto vive acá para que las secciones queden limpias
 * y sea fácil corregir datos sin tocar los componentes.
 */

export const NAV_ITEMS = [
  { id: "inicio", label: "Inicio" },
  { id: "resumen", label: "Resumen" },
  { id: "modelo-er", label: "Modelo ER" },
  { id: "unidades", label: "Unidades" },
  { id: "formularios", label: "Formularios" },
  { id: "informes", label: "Informes" },
  { id: "consultas", label: "Consultas SQL" },
  { id: "conclusiones", label: "Conclusiones" },
] as const;

export const AUTORES = ["Santiago Martínez", "Lucas Sosa", "Sophia Monte Domecq"];

export const MATERIA =
  "Introducción a los Sistemas de Gestión de Bases de Datos";

export const ANIO = "2026";

export const CIFRAS = [
  { valor: "Access", etiqueta: "Microsoft Access" },
  { valor: "6", etiqueta: "tablas" },
  { valor: "35", etiqueta: "consultas" },
  { valor: "9", etiqueta: "formularios" },
  { valor: "10", etiqueta: "informes" },
] as const;

export const RESUMEN_PROYECTO = [
  { campo: "Proyecto", valor: "CentralPay — Sistema de Gestión Centralizada de Facturas y Pagos" },
  { campo: "Autores", valor: AUTORES.join(", ") },
  { campo: "Herramienta", valor: "Microsoft Access (tablas, consultas, formularios e informes)" },
  { campo: "Tablas", valor: "6 (Usuarios, Proveedores, Servicios, Facturas, MetodosPago, Pagos)" },
  { campo: "Consultas", valor: "35 (selección, agrupación, acción y parámetros)" },
  { campo: "Formularios", valor: "9 (con menú principal de navegación)" },
  { campo: "Informes", valor: "10 (informe maestro con 2 subinformes)" },
  { campo: "Unidades aplicadas", valor: "10 de 10 unidades del programa de la materia" },
];

export type Entidad = {
  nombre: string;
  descripcion: string;
};

export const ENTIDADES: Entidad[] = [
  { nombre: "Usuarios", descripcion: "Personas que centralizan sus servicios en la plataforma." },
  { nombre: "Proveedores", descripcion: "Empresas prestadoras con su tipo de servicio: luz, agua, internet, telefonía." },
  { nombre: "Servicios", descripcion: "Cuenta que vincula a un usuario con un proveedor, con número de cuenta y descripción." },
  { nombre: "Facturas", descripcion: "Comprobantes emitidos por cada servicio, con monto, vencimiento y estado." },
  { nombre: "MetodosPago", descripcion: "Catálogo de medios de pago disponibles (tarjeta, efectivo, transferencia…)." },
  { nombre: "Pagos", descripcion: "Registro de cada pago aplicado a una factura, con método, fecha y monto." },
];

export const RELACIONES = [
  { origen: "Usuarios", destino: "Servicios", tipo: "1:N", regla: "Un usuario contrata muchos servicios" },
  { origen: "Proveedores", destino: "Servicios", tipo: "1:N", regla: "Un proveedor presta muchos servicios" },
  { origen: "Servicios", destino: "Facturas", tipo: "1:N", regla: "Un servicio genera muchas facturas" },
  { origen: "Facturas", destino: "Pagos", tipo: "1:N", regla: "Una factura puede recibir varios pagos" },
  { origen: "MetodosPago", destino: "Pagos", tipo: "1:N", regla: "Un método se usa en muchos pagos" },
];

/** Esquema relacional: se resaltan PK y FK al renderizar. */
export const ESQUEMA_RELACIONAL = [
  "Usuarios     (IdUsuario PK, Nombre, Apellido, Email, Telefono)",
  "Proveedores  (IdProveedor PK, NombreProveedor, TipoServicio)",
  "Servicios    (IdServicio PK, IdUsuario FK->Usuarios, IdProveedor FK->Proveedores,",
  "              NumeroCuenta, Descripcion)",
  "Facturas     (IdFactura PK, IdServicio FK->Servicios, FechaEmision,",
  "              FechaVencimiento, Monto, Estado)",
  "MetodosPago  (IdMetodoPago PK, NombreMetodo)",
  "Pagos        (IdPago PK, IdFactura FK->Facturas, IdMetodoPago FK->MetodosPago,",
  "              FechaPago, MontoPagado)",
];

export const NORMALIZACION = [
  {
    forma: "1FN",
    titulo: "Primera Forma Normal",
    detalle:
      "Todos los atributos son atómicos: no hay grupos repetidos ni campos multivaluados, y cada tabla tiene su clave primaria autonumérica.",
  },
  {
    forma: "2FN",
    titulo: "Segunda Forma Normal",
    detalle:
      "No existen dependencias parciales: todos los atributos no clave dependen de la clave primaria completa de su tabla.",
  },
  {
    forma: "3FN",
    titulo: "Tercera Forma Normal",
    detalle:
      "Sin dependencias transitivas: los datos de proveedores y métodos de pago se separaron en sus propias tablas para eliminar redundancia.",
  },
];

export type Unidad = {
  numero: number;
  tema: string;
  fecha: string;
  aplicacion: string;
};

export const UNIDADES: Unidad[] = [
  {
    numero: 1,
    tema: "Introducción a las BD y el Modelo Relacional",
    fecha: "Marzo 2026",
    aplicacion:
      "Análisis del problema de la gestión dispersa de facturas y elección del modelo relacional como base de la solución.",
  },
  {
    numero: 2,
    tema: "Modelo Entidad-Relación",
    fecha: "Marzo 2026",
    aplicacion:
      "Diseño del DER con las 6 entidades del sistema, sus atributos y las cardinalidades 1:N entre ellas.",
  },
  {
    numero: 3,
    tema: "Normalización: 1FN, 2FN y 3FN",
    fecha: "Abril 2026",
    aplicacion:
      "Verificación de las formas normales; MetodosPago y Proveedores se separaron en tablas propias para evitar redundancia.",
  },
  {
    numero: 4,
    tema: "Microsoft Access: tablas y tipos de datos",
    fecha: "Abril 2026",
    aplicacion:
      "Creación de las 6 tablas con tipos de datos adecuados, máscaras de entrada, reglas de validación y claves primarias.",
  },
  {
    numero: 5,
    tema: "Relaciones e integridad referencial",
    fecha: "Mayo 2026",
    aplicacion:
      "Definición de las 5 relaciones 1:N con integridad referencial exigida y actualización en cascada.",
  },
  {
    numero: 6,
    tema: "Consultas de selección (SQL)",
    fecha: "Mayo 2026",
    aplicacion:
      "Consultas Q-01 a Q-12: SELECT, WHERE, ORDER BY e INNER/LEFT JOIN sobre las tablas del sistema.",
  },
  {
    numero: 7,
    tema: "Consultas de agrupación y subconsultas",
    fecha: "Junio 2026",
    aplicacion:
      "Consultas Q-13 a Q-22: GROUP BY, HAVING, funciones agregadas y subconsultas para métricas de gasto y deuda.",
  },
  {
    numero: 8,
    tema: "Consultas de acción y con parámetros",
    fecha: "Junio 2026",
    aplicacion:
      "Consultas Q-23 a Q-35: INSERT, UPDATE, DELETE, SELECT INTO y consultas con PARAMETERS para filtros dinámicos.",
  },
  {
    numero: 9,
    tema: "Formularios e informes",
    fecha: "Julio 2026",
    aplicacion:
      "Construcción de los 9 formularios con menú principal y de los 10 informes con agrupación, totales y subinformes.",
  },
  {
    numero: 10,
    tema: "Integración y exposición del proyecto",
    fecha: "Julio 2026",
    aplicacion:
      "Carga de datos de prueba, verificación integral del sistema y preparación de la presentación frente a la clase.",
  },
];

export type Formulario = {
  codigo: string;
  nombre: string;
  titulo: string;
  descripcion: string;
  /** Ruta de la captura dentro de /public. */
  captura: string;
};

export const FORMULARIOS: Formulario[] = [
  {
    codigo: "Menú",
    nombre: "frm_Principal",
    titulo: "Menú principal",
    descripcion:
      "Panel de inicio con botones de navegación a los 8 módulos del sistema y botón de salida de la aplicación. Se abre automáticamente al iniciar la base.",
    captura: "/capturas/frm-principal.png",
  },
  {
    codigo: "F-01",
    nombre: "frm_Usuarios",
    titulo: "Gestión de usuarios",
    descripcion:
      "CRUD completo sobre la tabla Usuarios: nuevo registro, guardar y eliminar, con navegación entre registros.",
    captura: "/capturas/f-01-usuarios.png",
  },
  {
    codigo: "F-02",
    nombre: "frm_Proveedores",
    titulo: "Gestión de proveedores",
    descripcion:
      "Alta y edición de proveedores con cuadro combinado para el tipo de servicio (electricidad, agua, internet…).",
    captura: "/capturas/f-02-proveedores.png",
  },
  {
    codigo: "F-03",
    nombre: "frm_Servicios",
    titulo: "Gestión de servicios",
    descripcion:
      "Vincula usuario y proveedor con dos cuadros combinados FK que muestran el nombre y ocultan el Id (columna de 0 cm).",
    captura: "/capturas/f-03-servicios.png",
  },
  {
    codigo: "F-04",
    nombre: "frm_Facturas",
    titulo: "Gestión de facturas",
    descripcion:
      "Carga de facturas con selector de fecha para emisión y vencimiento y cuadro combinado para el estado.",
    captura: "/capturas/f-04-facturas.png",
  },
  {
    codigo: "F-05",
    nombre: "frm_Pagos",
    titulo: "Registro de pagos",
    descripcion:
      "Registra pagos con combos FK de factura y método de pago; FechaPago tiene valor predeterminado =Date().",
    captura: "/capturas/f-05-pagos.png",
  },
  {
    codigo: "F-06",
    nombre: "frm_MetodosPago",
    titulo: "Métodos de pago",
    descripcion:
      "Catálogo simple mantenido en vista alternativa Hoja de datos, embebida dentro del formulario.",
    captura: "/capturas/f-06-metodospago.png",
  },
  {
    codigo: "F-07",
    nombre: "frm_Busqueda",
    titulo: "Búsqueda de facturas",
    descripcion:
      "Formulario sin origen de datos: el botón Buscar arma una condición WHERE dinámica y la aplica con AplicarFiltro.",
    captura: "/capturas/f-07-busqueda.png",
  },
  {
    codigo: "F-08",
    nombre: "frm_Reportes",
    titulo: "Reporte por usuario",
    descripcion:
      "Combo selector que actualiza 2 subformularios y 4 totales (pagado, pendiente, vencido y general), con botón de vista previa del informe.",
    captura: "/capturas/f-08-reportes.png",
  },
];

export const INFORME_PRINCIPAL = {
  nombre: "inf_ReporteUsuario",
  titulo: "Reporte de Facturas y Pagos por Usuario",
  descripcion:
    "Informe maestro filtrado por usuario desde frm_Reportes: consolida en una sola vista imprimible todas sus facturas y pagos, con totales y fecha de generación.",
  subinformes: [
    {
      nombre: "Subinforme de facturas",
      descripcion:
        "Facturas del usuario con servicio, fechas de emisión y vencimiento, monto y estado.",
    },
    {
      nombre: "Subinforme de pagos",
      descripcion:
        "Pagos realizados con fecha, monto pagado y método de pago utilizado.",
    },
  ],
  tecnicas: [
    "Subinformes vinculados por usuario",
    "Totales: cantidad de facturas y de pagos",
    "Fecha de generación con =Now()",
    "Se abre filtrado desde frm_Reportes",
  ],
};

export const OTROS_INFORMES = [
  { nombre: "inf_ListadoUsuarios", descripcion: "Padrón completo de usuarios ordenado alfabéticamente." },
  { nombre: "inf_ListadoProveedores", descripcion: "Proveedores agrupados por rubro de servicio." },
  { nombre: "inf_ServiciosActivos", descripcion: "Servicios vigentes con su usuario y proveedor." },
  { nombre: "inf_FacturasImpagas", descripcion: "Facturas pendientes y vencidas, agrupadas por usuario." },
  { nombre: "inf_PagosPorMetodo", descripcion: "Pagos agrupados por método con totales por medio de pago." },
  { nombre: "inf_GastoMensual", descripcion: "Evolución mensual del gasto total facturado." },
  { nombre: "inf_ResumenGeneral", descripcion: "Panel general: totales de facturación, cobros y deuda." },
];

export type Consulta = {
  numero: string;
  nombre: string;
  tecnica: string;
  descripcion: string;
};

export type CategoriaConsultas = {
  id: string;
  etiqueta: string;
  rango: string;
  resumen: string;
  consultas: Consulta[];
};

export const CATEGORIAS_CONSULTAS: CategoriaConsultas[] = [
  {
    id: "simples",
    etiqueta: "Selección",
    rango: "Q-01 a Q-12",
    resumen: "Consultas de selección con SELECT, WHERE, ORDER BY y combinaciones JOIN.",
    consultas: [
      { numero: "Q-01", nombre: "qry_ListadoUsuarios", tecnica: "SELECT · ORDER BY", descripcion: "Listado completo de usuarios ordenado por apellido y nombre." },
      { numero: "Q-02", nombre: "qry_UsuariosActivos", tecnica: "WHERE", descripcion: "Usuarios con al menos un servicio en estado activo." },
      { numero: "Q-03", nombre: "qry_ProveedoresPorRubro", tecnica: "WHERE · ORDER BY", descripcion: "Proveedores filtrados por rubro de servicio." },
      { numero: "Q-04", nombre: "qry_ServiciosPorUsuario", tecnica: "INNER JOIN", descripcion: "Servicios contratados junto a los datos del usuario titular." },
      { numero: "Q-05", nombre: "qry_ServiciosConProveedor", tecnica: "INNER JOIN", descripcion: "Servicios con la razón social y el rubro de su proveedor." },
      { numero: "Q-06", nombre: "qry_FacturasDetalle", tecnica: "JOIN múltiple", descripcion: "Facturas con su servicio, usuario y proveedor en una sola vista." },
      { numero: "Q-07", nombre: "qry_FacturasImpagas", tecnica: "WHERE", descripcion: "Facturas cuyo estado es Pendiente, ordenadas por vencimiento." },
      { numero: "Q-08", nombre: "qry_FacturasVencidas", tecnica: "WHERE · Date()", descripcion: "Facturas impagas con fecha de vencimiento anterior a hoy." },
      { numero: "Q-09", nombre: "qry_PagosDetalle", tecnica: "INNER JOIN", descripcion: "Pagos con los datos de la factura y el método utilizado." },
      { numero: "Q-10", nombre: "qry_FacturasEntreFechas", tecnica: "BETWEEN", descripcion: "Facturas emitidas dentro de un rango de fechas dado." },
      { numero: "Q-11", nombre: "qry_UsuariosSinPagos", tecnica: "LEFT JOIN · IS NULL", descripcion: "Usuarios que todavía no registran ningún pago." },
      { numero: "Q-12", nombre: "qry_TopFacturasMayores", tecnica: "TOP · ORDER BY", descripcion: "Las 10 facturas de mayor importe del sistema." },
    ],
  },
  {
    id: "agrupacion",
    etiqueta: "Agrupación",
    rango: "Q-13 a Q-22",
    resumen: "Funciones agregadas con GROUP BY, HAVING y subconsultas.",
    consultas: [
      { numero: "Q-13", nombre: "qry_TotalFacturadoPorUsuario", tecnica: "GROUP BY · SUM", descripcion: "Total facturado acumulado por cada usuario." },
      { numero: "Q-14", nombre: "qry_TotalPagadoPorUsuario", tecnica: "GROUP BY · SUM", descripcion: "Total efectivamente pagado por cada usuario." },
      { numero: "Q-15", nombre: "qry_CantidadFacturasPorServicio", tecnica: "COUNT", descripcion: "Cantidad de facturas emitidas por tipo de servicio." },
      { numero: "Q-16", nombre: "qry_PromedioFacturaPorServicio", tecnica: "AVG", descripcion: "Importe promedio de factura para cada servicio." },
      { numero: "Q-17", nombre: "qry_GastoMensual", tecnica: "GROUP BY · Format()", descripcion: "Total facturado agrupado por mes y año de emisión." },
      { numero: "Q-18", nombre: "qry_UsuariosGastoAlto", tecnica: "HAVING", descripcion: "Usuarios cuya facturación total supera el umbral definido." },
      { numero: "Q-19", nombre: "qry_PagosPorMetodo", tecnica: "GROUP BY · COUNT · SUM", descripcion: "Cantidad y monto total de pagos por método de pago." },
      { numero: "Q-20", nombre: "qry_MaxMinPorProveedor", tecnica: "MAX · MIN", descripcion: "Factura más alta y más baja emitida por cada proveedor." },
      { numero: "Q-21", nombre: "qry_FacturasSobrePromedio", tecnica: "Subconsulta", descripcion: "Facturas cuyo importe supera el promedio general del sistema." },
      { numero: "Q-22", nombre: "qry_DeudaPorUsuario", tecnica: "Subconsulta · SUM", descripcion: "Saldo adeudado: total facturado menos total pagado por usuario." },
    ],
  },
  {
    id: "accion",
    etiqueta: "Acción",
    rango: "Q-23 a Q-30b",
    resumen: "Consultas que modifican datos: INSERT, UPDATE, DELETE y creación de tablas.",
    consultas: [
      { numero: "Q-23", nombre: "qry_InsertarMetodoPago", tecnica: "INSERT INTO", descripcion: "Agrega un nuevo método de pago al catálogo." },
      { numero: "Q-24", nombre: "qry_InsertarServicio", tecnica: "INSERT INTO", descripcion: "Da de alta un nuevo servicio contratado para un usuario." },
      { numero: "Q-25", nombre: "qry_MarcarFacturaPagada", tecnica: "UPDATE", descripcion: "Cambia el estado de la factura a Pagada al registrarse el pago total." },
      { numero: "Q-26", nombre: "qry_AumentoTarifa", tecnica: "UPDATE (%)", descripcion: "Aplica un incremento porcentual a las facturas pendientes de un servicio." },
      { numero: "Q-27", nombre: "qry_MarcarVencidas", tecnica: "UPDATE · Date()", descripcion: "Marca como Vencida toda factura pendiente con vencimiento cumplido." },
      { numero: "Q-28", nombre: "qry_EliminarPagosAnulados", tecnica: "DELETE", descripcion: "Elimina los pagos registrados como anulados." },
      { numero: "Q-29", nombre: "qry_EliminarFacturasAntiguas", tecnica: "DELETE · fecha", descripcion: "Depura facturas pagadas con más de dos años de antigüedad." },
      { numero: "Q-30", nombre: "qry_CrearHistoricoFacturas", tecnica: "SELECT INTO", descripcion: "Crea la tabla de histórico a partir de las facturas pagadas." },
      { numero: "Q-30b", nombre: "qry_ArchivarFacturas", tecnica: "INSERT INTO … SELECT", descripcion: "Anexa nuevas facturas pagadas a la tabla de histórico existente." },
    ],
  },
  {
    id: "parametros",
    etiqueta: "Parámetros",
    rango: "Q-31 a Q-35",
    resumen: "Consultas interactivas con PARAMETERS que piden valores al ejecutarse.",
    consultas: [
      { numero: "Q-31", nombre: "qry_FacturasPorUsuarioParam", tecnica: "PARAMETERS", descripcion: "Facturas del usuario cuyo apellido se ingresa al ejecutar." },
      { numero: "Q-32", nombre: "qry_FacturasEntreFechasParam", tecnica: "PARAMETERS · BETWEEN", descripcion: "Facturas emitidas entre dos fechas solicitadas por pantalla." },
      { numero: "Q-33", nombre: "qry_PagosPorMetodoParam", tecnica: "PARAMETERS", descripcion: "Pagos filtrados según el método de pago elegido." },
      { numero: "Q-34", nombre: "qry_ServiciosPorProveedorParam", tecnica: "PARAMETERS", descripcion: "Servicios prestados por el proveedor indicado." },
      { numero: "Q-35", nombre: "qry_ResumenUsuarioParam", tecnica: "PARAMETERS", descripcion: "Origen de datos del informe maestro: resume la actividad del usuario elegido." },
    ],
  },
];

export const LOGROS = [
  "Base de datos normalizada hasta 3FN con 6 tablas relacionadas",
  "Integridad referencial exigida en las 5 relaciones 1:N",
  "35 consultas SQL: selección, agrupación, acción y parámetros",
  "9 formularios con menú principal de navegación",
  "10 informes con agrupación, totales y subinformes",
  "Interfaz pensada para un usuario final sin conocimientos de Access",
  "Las 10 unidades del programa aplicadas en un caso real",
];

export const CONCLUSION =
  "CentralPay demuestra que una necesidad cotidiana —tener las facturas de luz, agua, internet, teléfono y gas dispersas en papeles, correos y aplicaciones distintas— puede resolverse con un diseño relacional sólido y las herramientas de Microsoft Access. El sistema es funcional de punta a punta: desde la carga de un usuario hasta el informe consolidado de su deuda. Además, el diseño normalizado deja la puerta abierta a escalar la solución: el mismo esquema puede migrarse a un motor como SQL Server o MySQL y conectarse a una interfaz web multiusuario sin rediseñar el modelo de datos.";
