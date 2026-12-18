// Contenido de la página pública de Natura Gym.
// Todo lo que el gym puede querer cambiar (precios, horarios, nombres) está acá,
// sin tocar el HTML. Fuente: Documentación/planes.md e instagram.md.

window.CONTENIDO = {
  gym: {
    nombre: 'Natura Gym',
    lema: ['Entrená con la ', 'mejor energía.'],
    bajada: 'Musculación, funcional, calistenia, cross y kinesiología en Av. Marconi 853, Río Cuarto. Desde Premium, con un profe que te guía.',
    direccion: 'Av. Marconi 853, Río Cuarto',
    mapa: 'https://www.google.com/maps/search/?api=1&query=Natura+gym+and+fitness,+Av.+Guillermo+Marconi+853,+R%C3%ADo+Cuarto',
    // El mapa de «Cómo llegar»: el punto es el de la ficha del gym en Google Maps (18/12).
    ubicacion: { lat: -33.1145988, lng: -64.3540047, zoom: 16 },
    comoLlegar: 'https://www.google.com/maps/dir/?api=1&destination=-33.1145988,-64.3540047',
    horario: 'Lunes a viernes 6:30 a 22:00 · sábados 11:00 a 13:30',
    whatsapp: '5493585725645',
    whatsappTexto: '358 572 5645',
    instagram: 'naturagym.riocuarto',
    convenios: ['Sancor Seguros', 'AGEC', 'Naranja X'],
    // Link a «Mis Actividades», la app que el gym usa hoy para los socios. Mientras
    // convivan, «Ingresar» lleva ahí. Vacío = no se muestra el botón.
    misActividades: '',
  },

  // Reunión con Yani (CM) del 24/09/2026: por ahora la página es una landing.
  // Dante no quiere publicar precios: con false, los planes muestran qué incluye
  // cada uno y el botón abre WhatsApp. Con true vuelven los precios y el toggle.
  mostrarPrecios: false,
  // Cuenta propia del socio (29/09). Desde el 13/10 el sistema es sólo de administración:
  // los socios no tienen cuenta y la página no muestra «Mi cuenta».
  cuentas: false,
  // Cómo se paga mientras no haya cobro en la página.
  comoPagar: 'Pagás en el gym o por transferencia y mandás el comprobante al WhatsApp del gym.',

  // Planes reales (flyer de septiembre 2026). Los precios son por mes.
  // El trimestral «congela el precio por 3 meses» y varía según cantidad de clases.
  planes: [
    { id: 'basico', nombre: 'Básico', mensual: 75000, tri: 58000, triNota: '1 a 3 clases · $ 63.000 con 4 a 6', ingresosPorDia: 1, clasesIncluidas: false, congelar: false,
      resumen: 'Sala y musculación',
      items: [['si', 'Acceso a sala y musculación'], ['no', 'Ayuda del profe en la sala'], ['no', 'Rutina personalizada por objetivo'], ['no', 'Seguimiento mensual del plan'], ['extra', 'Clases grupales: pago extra'], ['extra', 'Cinta caminadora: pago extra'], ['extra', '2 ingresos por día: pago extra'], ['no', 'Congelar días']] },
    { id: 'premium', nombre: 'Premium', mensual: 90000, tri: 75000, triNota: '1 a 3 clases · $ 80.000 con 4 a 6', elegido: true, ingresosPorDia: 1, clasesIncluidas: true, congelar: false,
      resumen: 'Con profe que te guía · clases incluidas',
      items: [['si', 'Acceso a sala y musculación'], ['si', '<b>Ayuda del profe en la sala</b>'], ['si', '<b>Rutina personalizada por objetivo</b>'], ['si', 'Seguimiento mensual del plan'], ['si', 'Clases grupales incluidas'], ['si', '15 % en estética (1ª y 2ª sesión) · 5 % en el bar'], ['extra', '2 ingresos por día: pago extra'], ['no', 'Congelar días']] },
    { id: 'gold', nombre: 'Gold', mensual: 130000, tri: 115000, triNota: '1 a 3 clases · $ 120.000 con 3 a 4', ingresosPorDia: 2, clasesIncluidas: true, congelar: true,
      resumen: 'Todo, 2 ingresos por día y congelar',
      items: [['si', 'Acceso a sala y musculación'], ['si', 'Ayuda del profe en la sala'], ['si', 'Rutina personalizada por objetivo'], ['si', 'Seguimiento mensual del plan'], ['si', 'Clases grupales incluidas'], ['si', '25 % en estética · 10 % en el bar'], ['si', '<b>2 ingresos por día</b>'], ['si', '<b>Congelar hasta 30 días por año</b>']] },
  ],
  descuentoEfectivo: 0.10,

  // Clases y horarios: tabla de Instagram (Documentación/instagram.md). Sin adjetivos que no estén ahí.
  clases: [
    { nombre: 'Cross Training', dias: 'Lun · Mié · Vie', horas: '06:30 y 18:00', desc: 'Fuerza y resistencia en circuito.' },
    { nombre: 'Calistenia', dias: 'Lun a vie', horas: '09:30, 14:30, 16:00 y 18:00', desc: 'Peso corporal, movilidad y control.' },
    { nombre: 'Natural Train', dias: 'Mar · Jue 07:30', horas: 'Lun · Jue 16:30', desc: 'Entrenamiento funcional general.' },
    { nombre: 'Natura Senior', dias: 'Mar · Jue', horas: '10:00', desc: 'Fuerza y equilibrio para mayores.' },
    { nombre: 'Cross Funcional', dias: 'Lun · Mié · Vie 17:30', horas: 'Mar · Jue 18:00', desc: 'Circuitos de todo el cuerpo.' },
    { nombre: 'Híbrido', dias: 'Lun · Mié · Vie', horas: '18:30', desc: 'Mitad sala, mitad funcional.' },
    { nombre: 'Aero Funcional', dias: 'Lun · Mié · Vie', horas: '19:30', desc: 'Funcional con trabajo aeróbico.' },
    { nombre: 'Aero Box', dias: 'Lun · Mié · Vie', horas: '19:30', desc: 'Boxeo recreativo, no competitivo.' },
  ],

  // Portada: la foto aérea de drone (provisoria). `foto` = ruta de la imagen o video; vacío = marcador.
  portada: { foto: '', etiqueta: 'Foto aérea del gym · la pasa el gym' },

  // Fotos de las salas: pasan solas, como un slider. `foto` vacío = marcador con el nombre.
  espacios: [
    { nombre: 'Sala de musculación', foto: '' },
    { nombre: 'Sala de funcional', foto: '' },
    { nombre: 'Recepción y bar', foto: '' },
    { nombre: 'Kinesiología', foto: '' },
    { nombre: 'Estética', foto: '' },
  ],

  // Equipo: fotos y fichas que pasó el gym por Drive (carpeta «- WEB», 15/12).
  //   que   → qué hace (vacío = el gym no lo dijo)
  //   horas → cuándo está (vacío = no se muestra)
  profes: [
    { ini: 'L', nombre: 'Leandro Quevedo', que: 'Sala · Cross funcional, Híbrido y Box', horas: 'Sala: lun a vie 6:30 a 11 · mar y jue 16 a 17', foto: 'recursos/profes/leandro-quevedo.jpg' },
    { ini: 'V', nombre: 'Valentina Werlen', que: 'Sala · turno tarde', horas: 'Lun a mié 17 a 22 · jue y vie 17 a 21', foto: 'recursos/profes/valentina-werlen.jpg' },
    { ini: 'D', nombre: 'Dante Lupo', que: 'Sala · turno noche', horas: 'Lun a vie 18 a 22', foto: 'recursos/profes/dante-lupo.jpg' },
    { ini: 'N', nombre: 'Nahuel Pereyra', que: '', horas: 'Lun, mié y vie 9:30, 16, 18 y 19:30 (avanzado) · mar y jue 9:30, 17 y 19', foto: 'recursos/profes/nahuel-pereyra.jpg' },
    { ini: 'L', nombre: 'Luciano Pagano', que: '', horas: '', foto: 'recursos/profes/luciano-pagano.jpg' },
    { ini: 'L', nombre: 'Laura Davoli', que: 'Kinesióloga · responsable de kinesiología', horas: '', foto: 'recursos/profes/laura-davoli.jpg' },
    { ini: 'F', nombre: 'Florencia Torres', que: 'Recepción · turno mañana', horas: 'Lun, mié y vie 7 a 13 · mar y jue 7 a 14', foto: 'recursos/profes/florencia-torres.jpg' },
  ],
  kinesiologia: { telefono: '358 413 5318' },

  // Centro integral: lo que hay además de entrenar. Textos cortos; los completa el gym.
  //   quienes → nombres de los profesionales (vacío = no se muestra la línea)
  //   contacto → teléfono para turnos (vacío = WhatsApp general)
  integral: [
    { id: 'kinesiologia', nombre: 'Kinesiología', foto: '',
      detalle: 'Rehabilitación de lesiones, masajes, relajación y recuperación después de entrenar.',
      quienes: ['Fede', 'Laura'], contacto: '358 413 5318', contactoWa: '5493584135318' },
    { id: 'nutricion', nombre: 'Nutrición', foto: '',
      detalle: 'Un plan de alimentación que acompañe tu objetivo de entrenamiento.',
      quienes: ['Florencia Vélez'], contacto: '', contactoWa: '' },
    { id: 'estetica', nombre: 'Estética', foto: '',
      detalle: 'Equipos de estética corporal. Desde Premium, con descuento en las primeras sesiones.',
      quienes: [], contacto: '', contactoWa: '' },
  ],

  // Comunidad: lo que pasa en el gym fuera del entrenamiento. Se lee como noticias:
  // arriba lo próximo con fecha, después lo que se repite. Para sumar una, una fila acá.
  //   fecha → 'AAAA-MM-DD' si es un evento puntual (pasada la fecha, deja de mostrarse)
  //   cuando → cómo se lee en la página
  novedades: [
    { fecha: '2026-10-10', cuando: 'Sáb 10/10 · 9:30', tipo: 'Salida', titulo: 'Bicicleteada Natura', detalle: 'Salimos todos juntos desde el gym. Traé tu bici; socios y amigos.', foto: '' },
    { fecha: '2026-10-31', cuando: 'Octubre', tipo: 'Charla', titulo: 'Entre mates y café', detalle: 'Una charla abierta para conocernos y hablar de entrenamiento y bienestar.', foto: '' },
    { fecha: null, cuando: 'Sábados', tipo: 'Charlas', titulo: 'Sábado Natura', detalle: 'Charlas de bienestar y comunidad los sábados a la mañana.', foto: '' },
    { fecha: null, cuando: 'Martes', tipo: 'Feria', titulo: 'Martes Comunidad', detalle: 'Feria de emprendedores adentro del gym.', foto: '' },
    { fecha: null, cuando: 'Al aire libre', tipo: 'Clase', titulo: 'Natura Open Air', detalle: 'Clases grupales en el parque y trekking con Naturaventura.', foto: '' },
    { fecha: null, cuando: 'Fin de año', tipo: 'Fiesta', titulo: 'Natura Fest', detalle: 'La fiesta de fin de año del gym.', foto: '' },
  ],

  // Cinta de logos al final de la página. `logo` = ruta al PNG en blanco, recortado
  // y a 80 px de alto (recursos/alianzas/); vacío = se muestra el nombre.
  // Logos del Drive del gym (15/12), pasados a blanco para que la cinta sea pareja.
  alianzas: [
    { nombre: 'Powerade', logo: 'recursos/alianzas/powerade.png' },
    { nombre: 'Across Sport Nutrition', logo: '' },
    { nombre: 'Naranja X', logo: 'recursos/alianzas/naranja-x.png' },
    { nombre: 'Prevención Salud de Sancor Seguros', logo: 'recursos/alianzas/prevencion-salud.png' },
    { nombre: 'AGEC Río Cuarto', logo: 'recursos/alianzas/agec.png' },
    { nombre: 'La Urumpta Hotel & Spa', logo: 'recursos/alianzas/la-urumpta.png' },
    { nombre: 'Naturaventura', logo: '' },
    { nombre: 'Depor Gym R4', logo: 'recursos/alianzas/depor-gym.png' },
    { nombre: 'Vitnik', logo: 'recursos/alianzas/vitnik.png' },
    { nombre: 'Florencia Vélez · Nutrición integral', logo: 'recursos/alianzas/florencia-velez.png' },
    { nombre: 'Compagnucci Social', logo: 'recursos/alianzas/compagnucci-social.png' },
    { nombre: 'La Bancaria', logo: 'recursos/alianzas/la-bancaria.png' },
    { nombre: 'Judiciales Río Cuarto', logo: 'recursos/alianzas/judiciales.png' },
    { nombre: 'Círculo de Suboficiales de la Fuerza Aérea · Río Cuarto', logo: 'recursos/alianzas/pucara.png' },
  ],

  // Beneficios: lo que el socio recibe además de entrenar. Fuente: historias de
  // Instagram del gym (carpeta Beneficios/) y el flyer de planes. Para agregar uno
  // nuevo se suma una fila acá; la página los agrupa por `tipo`:
  //   dia      → pasa un día fijo de la semana (bar)
  //   pago     → cómo conviene pagar
  //   plan     → viene con el plan (Premium / Gold)
  //   convenio → alianzas con otras empresas
  // `desde` = a partir de qué plan vale (null = todos). `marca` = la empresa aliada.
  beneficios: [
    { tipo: 'dia', dia: 'Martes', marca: 'Powerade', titulo: '60 % en la segunda bebida', detalle: 'En la segunda consumición de Powerade, Monster o agua, en el bar del gym.', desde: null },
    { tipo: 'dia', dia: 'Jueves', marca: 'Across Sport Nutrition', titulo: 'Bebida isotónica libre', detalle: 'Todo el día, en el bar del gym.', desde: null },
    { tipo: 'pago', marca: 'Naranja X', titulo: 'El trimestral en cuotas con Plan Z', detalle: 'Pagás el plan de 3 meses con tu tarjeta Naranja X en cuotas. Precio congelado por 3 meses.', desde: null },
    { tipo: 'pago', marca: null, titulo: '10 % menos en efectivo', detalle: 'En cualquier plan, no acumulable con otras promos.', desde: null },
    { tipo: 'plan', marca: null, titulo: '15 % en estética', detalle: 'En la primera y segunda sesión. Con Gold, 25 %.', desde: 'premium' },
    { tipo: 'plan', marca: null, titulo: '5 % en el bar', detalle: 'Con Gold, 10 %.', desde: 'premium' },
    { tipo: 'plan', marca: null, titulo: 'Congelá hasta 30 días por año', detalle: 'Te vas de viaje y el plan te espera.', desde: 'gold' },
    { tipo: 'convenio', marca: 'Sancor Seguros · Prevención Salud', titulo: 'Obras sociales', detalle: 'Descuento para afiliados. Consultá con tu credencial.', desde: null },
    { tipo: 'convenio', marca: 'AGEC', titulo: 'Gremios', detalle: 'Para afiliados al gremio de empleados de comercio.', desde: null },
    { tipo: 'convenio', marca: null, titulo: 'Universidades', detalle: 'Convenios para estudiantes y docentes. Preguntá cuál aplica a tu facultad.', desde: null },
  ],

  // Cómo se paga. Lo que está vacío lo completa el gym (ver sitio/README.md):
  //   mercadoPago.links → un link de pago por plan y período (los crea el gym en la
  //                       app de Mercado Pago: Cobrar → Link de pago); la página lo
  //                       convierte en QR. Clave: '<plan>-<periodo>', p. ej. 'premium-mensual'.
  //   mercadoPago.qrImagen → si prefiere el QR fijo del local (una imagen), va acá.
  //   alias → alias de transferencia (CBU/CVU).
  pagos: {
    mercadoPago: { links: {}, qrImagen: '' },
    alias: '',
    titular: 'Natura Gym and Fitness',
    naranjaX: {
      opciones: [
        { id: 'plan_z', nombre: 'Plan Z', detalle: 'El trimestral en cuotas, con precio congelado 3 meses.', periodo: 'trimestral' },
        { id: 'un_pago', nombre: 'Un pago', detalle: 'Mensual o trimestral, se debita en el resumen.', periodo: null },
      ],
      nota: 'Las cuotas exactas te las confirma el gym al pasar la tarjeta. También aceptan Visa y Mastercard.',
    },
  },
};
