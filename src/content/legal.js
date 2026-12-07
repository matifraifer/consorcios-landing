// Contenido de las páginas legales. Lo usan los componentes React
// (PrivacyPolicy / TermsOfService) y el script de build
// scripts/prerender-legal.mjs, que genera HTML estático para que el texto esté
// en el HTML sin depender de JavaScript (lo exige la verificación de Google).

export const CONTACT_EMAIL = 'matiasfraifer14@gmail.com'

export const privacyPolicy = {
  path: '/privacidad',
  title: 'Política de Privacidad',
  updatedAt: '7 de diciembre de 2026',
  intro: `En Granito valoramos tu privacidad. Esta política describe qué datos personales recopilamos a través del sitio web granito.com.ar y de la aplicación Granito (app.granito.com.ar), una plataforma para la administración de consorcios y la gestión inmobiliaria; para qué los usamos, con quién los compartimos y qué derechos tenés sobre ellos.`,
  sections: [
    {
      title: '1. Quiénes somos',
      body: `Granito es responsable del tratamiento de los datos de las cuentas de usuario de la aplicación y de los datos recopilados en este sitio web. Podés contactarnos en ${CONTACT_EMAIL}.`,
    },
    {
      title: '2. Datos que obtenemos al iniciar sesión con Google',
      body: `Si creás tu cuenta o ingresás con "Continuar con Google", Google nos comparte únicamente tu nombre, tu dirección de correo electrónico, tu foto de perfil y un identificador de tu cuenta de Google (permisos "openid", "email" y "profile"). No accedemos a tus correos, contactos, archivos ni a ningún otro dato de tu cuenta de Google. Usamos estos datos solo para crear tu cuenta, autenticarte cada vez que ingresás, mostrar tu nombre y foto dentro de la aplicación y vincularte con la inmobiliaria o administración a la que pertenecés.`,
    },
    {
      title: '3. Otros datos que recopilamos',
      body: `Datos de registro: el nombre de tu inmobiliaria o administración, tu nombre y apellido, tu nombre de usuario y, si lo indicás, tu teléfono o WhatsApp. Datos que cargás al usar la aplicación: información de consorcios, unidades funcionales, propietarios, inquilinos, contactos, propiedades, contratos, gastos, pagos, reclamos y documentos. Datos de este sitio web: la información que nos envíes por formularios de contacto o encuestas. Datos técnicos: tipo de navegador, dispositivo, dirección IP y páginas visitadas, mediante cookies necesarias para mantener tu sesión y herramientas de analítica.`,
    },
    {
      title: '4. Para qué usamos los datos',
      body: `Para prestar el servicio: crear y administrar tu cuenta, permitirte gestionar consorcios, propiedades, contratos y cobros, generar liquidaciones y recibos, enviar avisos y comunicaciones a los destinatarios que vos indiques, y procesar pagos. También para dar soporte, mantener la seguridad de la plataforma, prevenir fraudes, mejorar el servicio y cumplir obligaciones legales. No usamos tus datos para publicidad ni los vendemos.`,
    },
    {
      title: '5. Uso limitado de los datos de Google',
      body: `El uso y la transferencia a cualquier otra aplicación de la información recibida de las APIs de Google se ajusta a la Política de Datos de Usuario de los Servicios de API de Google (Google API Services User Data Policy), incluidos los requisitos de Uso Limitado. Los datos obtenidos de Google se usan exclusivamente para identificarte e iniciar sesión en Granito; no se transfieren a terceros salvo a los proveedores que alojan la aplicación, no se usan para publicidad ni para entrenar modelos de inteligencia artificial, y ninguna persona los lee salvo con tu consentimiento, por razones de seguridad o por obligación legal.`,
    },
    {
      title: '6. Datos de terceros cargados por nuestros clientes',
      body: `Las inmobiliarias y administraciones que usan Granito cargan datos de sus propietarios, inquilinos y contactos. Respecto de esos datos, Granito actúa como encargado del tratamiento: los procesa únicamente por cuenta y según las instrucciones de cada cliente, para prestarle el servicio, y cada cliente es responsable de contar con la base legal para tratarlos. Si sos propietario, inquilino o contacto de uno de nuestros clientes y querés ejercer tus derechos, podés dirigirte a esa inmobiliaria o administración, o escribirnos y lo derivaremos.`,
    },
    {
      title: '7. Con quién compartimos los datos',
      body: `No vendemos ni alquilamos datos personales. Los compartimos solo con proveedores que nos ayudan a prestar el servicio y que están obligados a resguardarlos: alojamiento de la base de datos y autenticación (Supabase), alojamiento web (Vercel), procesamiento de pagos (Mercado Pago; Granito no almacena datos de tarjetas), envío de mensajes de WhatsApp y correos electrónicos (Twilio, Resend), y procesamiento con inteligencia artificial de documentos que vos decidas cargar para autocompletar datos (Anthropic), que no usa esa información para entrenar sus modelos. También podemos compartir datos cuando lo exija la ley o una autoridad competente.`,
    },
    {
      title: '8. Seguridad',
      body: `Los datos viajan cifrados (HTTPS) y se almacenan en servidores con controles de acceso. Cada inmobiliaria o administración solo puede acceder a sus propios datos. Adoptamos medidas técnicas y organizativas razonables para protegerlos contra accesos no autorizados, pérdida o alteración, aunque ningún sistema es completamente seguro.`,
    },
    {
      title: '9. Conservación y eliminación',
      body: `Conservamos los datos mientras tu cuenta esté activa o mientras sean necesarios para prestar el servicio y cumplir obligaciones legales. Podés pedir la eliminación de tu cuenta y de tus datos escribiendo a ${CONTACT_EMAIL}; la procesamos dentro de los 30 días, salvo los datos que debamos conservar por obligación legal. También podés revocar el acceso de Granito a tu cuenta de Google en cualquier momento desde https://myaccount.google.com/permissions.`,
    },
    {
      title: '10. Tus derechos',
      body: `De acuerdo con la Ley N° 25.326 de Protección de Datos Personales de la República Argentina, tenés derecho a acceder, rectificar, actualizar y solicitar la supresión de tus datos personales, escribiendo a ${CONTACT_EMAIL}. La Agencia de Acceso a la Información Pública, en su carácter de Órgano de Control de la Ley N° 25.326, tiene la atribución de atender las denuncias y reclamos que se interpongan por incumplimiento de las normas sobre protección de datos personales.`,
    },
    {
      title: '11. Menores de edad',
      body: `Granito está dirigido a profesionales y empresas. No está destinado a menores de 18 años y no recopilamos a sabiendas datos de menores.`,
    },
    {
      title: '12. Cambios en esta política',
      body: `Podemos actualizar esta política ocasionalmente. Los cambios se publicarán en esta misma página indicando la fecha de la última actualización y, si son relevantes, te avisaremos por correo electrónico o dentro de la aplicación.`,
    },
    {
      title: '13. Contacto',
      body: `Si tenés preguntas sobre esta política o sobre el tratamiento de tus datos personales, escribinos a ${CONTACT_EMAIL}.`,
    },
  ],
}

export const termsOfService = {
  path: '/condiciones',
  title: 'Condiciones del Servicio',
  updatedAt: '7 de diciembre de 2026',
  intro: `Estas Condiciones del Servicio regulan el acceso y uso del sitio web granito.com.ar y de la aplicación Granito (app.granito.com.ar). Te recomendamos leerlas con atención.`,
  sections: [
    {
      title: '1. Aceptación de las condiciones',
      body: `Al acceder y utilizar este sitio web y los servicios de Granito, aceptás estas Condiciones del Servicio. Si no estás de acuerdo con alguna de ellas, te pedimos que no utilices el sitio ni los servicios.`,
    },
    {
      title: '2. Descripción del servicio',
      body: `Granito ofrece herramientas digitales para la administración de consorcios (expensas, liquidaciones, cobros, avisos y reclamos) y para la gestión inmobiliaria (propiedades, contactos, seguimientos, contratos de alquiler y cobros), además de la comunicación con propietarios e inquilinos. Podemos modificar, suspender o discontinuar total o parcialmente cualquier funcionalidad del servicio en cualquier momento.`,
    },
    {
      title: '3. Registro y cuentas de usuario',
      body: `Para usar la aplicación es necesario crear una cuenta, ingresando con tu cuenta de Google. Te comprometés a proporcionar información veraz y actualizada, y sos responsable de mantener la seguridad de tu acceso y de toda la actividad que ocurra en tu cuenta. Los administradores de una cuenta pueden invitar a otros usuarios y son responsables de los permisos que les otorgan. Si detectás un uso no autorizado, debés notificarnos de inmediato.`,
    },
    {
      title: '4. Uso aceptable',
      body: `Te comprometés a utilizar el servicio de forma lícita y de buena fe. No está permitido usar el servicio para actividades fraudulentas, enviar contenido ofensivo o ilegal, enviar comunicaciones no solicitadas, intentar acceder sin autorización a sistemas o datos de terceros, ni interferir con el funcionamiento normal de la plataforma.`,
    },
    {
      title: '5. Contenido y datos del usuario',
      body: `Sos responsable del contenido y los datos que cargues o compartas a través del servicio (por ejemplo, datos de propietarios e inquilinos, mensajes, documentos o reclamos) y de contar con la autorización necesaria para tratarlos. Nos otorgás una licencia limitada para almacenar, procesar y mostrar dicho contenido con el único fin de prestar el servicio.`,
    },
    {
      title: '6. Propiedad intelectual',
      body: `El sitio, la marca Granito, el software, los diseños y los contenidos propios son propiedad de Granito o de sus licenciantes y están protegidos por la normativa de propiedad intelectual. No se otorga ningún derecho sobre ellos más allá del necesario para usar el servicio conforme a estas condiciones.`,
    },
    {
      title: '7. Privacidad',
      body: `El tratamiento de tus datos personales se rige por nuestra Política de Privacidad, disponible en granito.com.ar/privacidad, que forma parte integrante de estas condiciones.`,
    },
    {
      title: '8. Limitación de responsabilidad',
      body: `El servicio se brinda "tal como está" y "según disponibilidad". En la medida permitida por la ley, Granito no será responsable por daños indirectos, lucro cesante, pérdida de datos o interrupciones del servicio derivadas de causas ajenas a su control razonable. Granito no es responsable por las decisiones que los administradores, inmobiliarias o miembros de un consorcio tomen en base a la información cargada en la plataforma.`,
    },
    {
      title: '9. Suspensión y cancelación',
      body: `Podés dejar de usar el servicio y pedir la baja de tu cuenta en cualquier momento. Nos reservamos el derecho de suspender o cancelar cuentas que incumplan estas condiciones o que se utilicen de forma que pueda causar perjuicio a Granito o a terceros.`,
    },
    {
      title: '10. Modificaciones',
      body: `Podemos actualizar estas condiciones ocasionalmente. Los cambios serán publicados en esta página indicando la fecha de la última actualización. El uso continuado del servicio luego de la publicación implica la aceptación de las condiciones modificadas.`,
    },
    {
      title: '11. Ley aplicable y jurisdicción',
      body: `Estas condiciones se rigen por las leyes de la República Argentina. Cualquier controversia será sometida a los tribunales ordinarios competentes de la República Argentina, sin perjuicio de los derechos que correspondan a los consumidores según la Ley N° 24.240 de Defensa del Consumidor.`,
    },
    {
      title: '12. Contacto',
      body: `Si tenés preguntas sobre estas Condiciones del Servicio, podés escribirnos a ${CONTACT_EMAIL}.`,
    },
  ],
}
