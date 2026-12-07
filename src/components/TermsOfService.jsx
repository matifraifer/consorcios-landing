import LegalPage from './LegalPage'

const sections = [
  {
    title: '1. Aceptación de las condiciones',
    body: `Al acceder y utilizar este sitio web y los servicios de Granito, aceptás estas Condiciones del Servicio. Si no estás de acuerdo con alguna de ellas, te pedimos que no utilices el sitio ni los servicios.`,
  },
  {
    title: '2. Descripción del servicio',
    body: `Granito ofrece herramientas digitales para facilitar la administración de consorcios y la comunicación entre administradores, propietarios e inquilinos. Podemos modificar, suspender o discontinuar total o parcialmente cualquier funcionalidad del servicio en cualquier momento.`,
  },
  {
    title: '3. Registro y cuentas de usuario',
    body: `Para usar algunas funcionalidades puede ser necesario crear una cuenta. Te comprometés a proporcionar información veraz y actualizada, y sos responsable de mantener la confidencialidad de tus credenciales y de toda la actividad que ocurra en tu cuenta. Si detectás un uso no autorizado, debés notificarnos de inmediato.`,
  },
  {
    title: '4. Uso aceptable',
    body: `Te comprometés a utilizar el servicio de forma lícita y de buena fe. No está permitido usar el servicio para actividades fraudulentas, enviar contenido ofensivo o ilegal, intentar acceder sin autorización a sistemas o datos de terceros, ni interferir con el funcionamiento normal de la plataforma.`,
  },
  {
    title: '5. Contenido del usuario',
    body: `Sos responsable del contenido que cargues o compartas a través del servicio (por ejemplo, mensajes, documentos o reclamos). Nos otorgás una licencia limitada para almacenar, procesar y mostrar dicho contenido con el único fin de prestar el servicio.`,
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
    body: `El servicio se brinda "tal como está" y "según disponibilidad". En la medida permitida por la ley, Granito no será responsable por daños indirectos, lucro cesante, pérdida de datos o interrupciones del servicio derivadas de causas ajenas a su control razonable. Granito no es responsable por las decisiones que los administradores o miembros de un consorcio tomen en base a la información cargada en la plataforma.`,
  },
  {
    title: '9. Suspensión y cancelación',
    body: `Podés dejar de usar el servicio en cualquier momento. Nos reservamos el derecho de suspender o cancelar cuentas que incumplan estas condiciones o que se utilicen de forma que pueda causar perjuicio a Granito o a terceros.`,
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
    body: `Si tenés preguntas sobre estas Condiciones del Servicio, podés escribirnos a contacto@granito.com.ar.`,
  },
]

export default function TermsOfService() {
  return (
    <LegalPage
      title="Condiciones del Servicio"
      updatedAt="7 de diciembre de 2026"
      intro="Estas Condiciones del Servicio regulan el acceso y uso del sitio web y de los servicios ofrecidos por Granito. Te recomendamos leerlas con atención."
      sections={sections}
    />
  )
}
