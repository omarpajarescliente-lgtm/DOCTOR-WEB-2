/**
 * Artículos del blog del Dr. Omar Pajares — contenido médico original
 * Texto fiel a los PDFs proporcionados por el Dr. Omar Pajares Tequen.
 * No se ha modificado el contenido clínico; solo se ha estructurado para web y SEO.
 */

/** Imagen fotográfica real del consultorio para ilustrar el artículo */
export interface BlogImage {
  /** Ruta pública de la imagen, bajo /images/blog/ */
  src: string;
  /** Texto alt descriptivo (SEO + accesibilidad) */
  alt: string;
  /** Pie de foto bajo la imagen */
  caption?: string;
  /** Imagen vertical: se muestra a altura fija, centrada */
  portrait?: boolean;
}

export interface BlogSection {
  heading: string;
  /** Markdown ligero: **bold**, listas con "- " */
  body: string[];
  /** Foto real del consultorio asociada a esta sección */
  image?: BlogImage;
}

export interface BlogPost {
  slug: string;
  title: string;
  /** Título corto para tarjetas y menús */
  shortTitle: string;
  /** Resumen de 1-2 líneas para listado y meta description */
  excerpt: string;
  category: string;
  keywords: string[];
  datePublished: string; // ISO YYYY-MM-DD — real, no inventada
  dateModified?: string;
  author: {
    name: string;
    credentials: string;
    url: string;
  };
  /** Imagen principal del artículo (foto real del consultorio, en /images/blog/) */
  heroImage?: string;
  /** Texto alt de la imagen principal */
  heroImageAlt?: string;
  /** Pie de foto de la imagen principal */
  heroImageCaption?: string;
  /** Secciones del artículo (contenido jerarquizado H2) */
  sections: BlogSection[];
  /** Preguntas frecuentes para FAQ schema (People Also Ask) */
  faqs?: { question: string; answer: string }[];
  /** CTA final del propio doctor */
  closingCta?: {
    title: string;
    body: string;
  };
}

const AUTHOR = {
  name: 'Dr. Omar Pajares',
  credentials: 'Médico Fisiatra — C.M.P. 39485 / R.N.E. 21084',
  url: 'https://www.dromarpajares.com/el-doctor',
};

const DATE_PUBLISHED = '2026-12-01';

export const blogPosts: BlogPost[] = [
  // ============================================================
  // ARTÍCULO 1 — PRP para artrosis de rodilla
  // ============================================================
  {
    slug: 'plasma-rico-en-plaquetas-artrosis-rodilla',
    title: 'Plasma rico en plaquetas para la artrosis de rodilla: ¿por qué importa tanto saber de dónde viene el dolor?',
    shortTitle: 'PRP para artrosis de rodilla',
    excerpt:
      'Si ya te aplicaron plasma y el dolor al caminar persiste, el problema suele ser un diagnóstico incompleto. Explico cómo identifico el origen real del dolor antes de indicar PRP en mi consultorio de Lima.',
    category: 'Rodilla',
    keywords: [
      'plasma rico en plaquetas artrosis rodilla',
      'PRP rodilla Lima',
      'infiltración rodilla sin cirugía',
      'artrosis de rodilla tratamiento Perú',
      'dolor de rodilla al caminar',
      'medicina regenerativa Lima',
    ],
    datePublished: DATE_PUBLISHED,
    author: AUTHOR,
    heroImage: '/images/blog/prp-rodilla-evaluacion-ecografica.jpg',
    heroImageAlt: 'El Dr. Omar Pajares evalúa la rodilla de una paciente con ecografía musculoesquelética antes de indicar plasma rico en plaquetas',
    heroImageCaption: 'La evaluación clínica y ecográfica de la rodilla permite identificar el origen real del dolor antes de indicar PRP.',
    sections: [
      {
        heading: 'Introducción',
        body: [
          'Muchos pacientes llegan a mi consultorio en Lima después de una o varias infiltraciones de rodilla. Traen una resonancia que dice «desgaste de cartílago» o «rotura de menisco» y una pregunta muy concreta: «Doctor, si ya me pusieron plasma, ¿por qué me sigue doliendo al caminar?»',
          'Después de atender a miles de pacientes a lo largo de los años, uno de los problemas que veo con más frecuencia es un diagnóstico equivocado o incompleto. Una persona puede tener artrosis y, al mismo tiempo, sentir su dolor habitual en la inserción de un tendón. Si todo el tratamiento se dirige al interior de la articulación, esa molestia puede persistir. Por eso, antes de indicar plasma rico en plaquetas (PRP) para la artrosis de rodilla, empiezo con dos preguntas: ¿qué grado de artrosis tiene esta rodilla y qué estructura explica el dolor que limita al paciente?',
        ],
      },
      {
        heading: 'Tener desgaste de cartílago explica solo una parte de la historia',
        body: [
          'Cuando evalúo una rodilla, le pido al paciente que me señale con un dedo dónde le duele y que me diga qué movimiento reproduce esa molestia. ¿Le duele al bajar escaleras? ¿Al levantarse de una silla? ¿Puede caminar varias cuadras, pero siente una punzada en la cara interna de la rodilla cuando gira? Esos detalles orientan el examen.',
          'El cartílago articular sano carece de terminaciones nerviosas. En cambio, la membrana que recubre la articulación, el hueso que está debajo del cartílago, la cápsula, los ligamentos y los tendones sí tienen terminaciones capaces de transmitir señales de dolor. Eso ayuda a entender por qué dos personas con radiografías parecidas pueden tener molestias muy distintas.',
          'En consulta comparo lo que el paciente siente al caminar con lo que encuentro al explorar la rodilla. Reviso sus radiografías, de preferencia tomadas de pie cuando corresponde, y utilizo la ecografía para examinar los tejidos blandos. Si los hallazgos de la rodilla no explican los síntomas, también evalúo la cadera y la columna antes de proponer otra infiltración.',
        ],
      },
      {
        heading: '¿Cómo actúa el plasma rico en plaquetas?',
        body: [
          'El PRP se prepara a partir de una muestra de sangre del propio paciente. La sangre se centrifuga para obtener una porción de plasma con una mayor concentración de plaquetas. Al activarse, las plaquetas liberan factores de crecimiento y otras proteínas que envían señales a las células cercanas. Estas señales pueden modificar la respuesta inflamatoria local y participar en procesos como la producción y reorganización del colágeno.',
          '¿Y qué significa eso para alguien con artrosis? El objetivo clínico es aliviar el dolor y recuperar función: volver a caminar hasta el mercado, bajar una escalera o levantarse de la mesa con menos dificultad. No se ha demostrado que el PRP haga crecer de nuevo el cartílago perdido.',
        ],
        image: {
          src: '/images/blog/centrifugado-plasma-rico-en-plaquetas.jpg',
          alt: 'Centrífuga de laboratorio donde se procesa la sangre del paciente para obtener plasma rico en plaquetas',
          caption: 'La sangre del propio paciente se centrifuga para concentrar las plaquetas y sus factores de crecimiento.',
        },
      },
      {
        heading: 'Cómo aplicamos el PRP con ecografía en nuestro centro',
        body: [
          'Nuestra técnica toma de la proloterapia una idea que influye mucho en mi forma de examinar: prestar atención a los puntos donde los ligamentos y tendones se unen al hueso. Los ligamentos ayudan a mantener estable la rodilla. Los tendones transmiten la fuerza muscular que permite sostener el peso, levantarse y controlar cada paso. Cuando uno de esos puntos reproduce el dolor habitual del paciente, merece una evaluación específica. La proloterapia clásica suele utilizar dextrosa. En el procedimiento que proponemos aquí, utilizamos PRP.',
          'Hay infiltraciones que se realizan únicamente dentro de la articulación y otras que se guían palpando referencias anatómicas. En nuestro centro usamos ecografía para ver la estructura que queremos tratar y seguir la punta de la aguja en tiempo real. Si encontramos un componente intraarticular, podemos tratar la articulación. Si el examen también identifica un ligamento o una inserción tendinosa que coincide con los síntomas, valoramos una aplicación dirigida a ese tejido.',
          'Con los años, la experiencia que más nos ha servido es reconocer cuándo un hallazgo ecográfico coincide con la molestia del paciente. Hemos visto a personas que ya habían recibido tratamiento en otros centros y que, al reevaluar el origen del dolor y ajustar la zona tratada, refieren mejoría desde la primera sesión. Es una observación de nuestra práctica.',
        ],
      },
      {
        heading: '¿En qué grado de artrosis de rodilla consideramos el PRP?',
        body: [
          'En nuestra práctica lo consideramos principalmente en pacientes con artrosis leve o moderada cuyo dolor sigue limitando actividades a pesar del ejercicio terapéutico y otras medidas iniciales. Antes de aplicarlo, valoramos el grado de desgaste, la alineación, la movilidad y lo que la persona necesita volver a hacer. El consenso europeo ESSKA-ICRS también sitúa las indicaciones más favorables en pacientes seleccionados con artrosis no avanzada.',
          'En una artrosis severa o grado 4, especialmente si la rodilla está muy desviada y el paciente apenas puede caminar pese al tratamiento conservador, en nuestro centro recomendamos una evaluación para prótesis de rodillas. La decisión toma en cuenta cuánto afectan el dolor y la pérdida de movilidad a su vida diaria.',
        ],
      },
      {
        heading: '¿Y si tengo más de 50 años y la resonancia dice que tengo el menisco roto?',
        body: [
          'Es una consulta frecuente. Con la edad aparecen lesiones meniscales degenerativas incluso en personas que caminan sin dolor. Por eso, al leer «rotura de menisco», conviene comprobar si ese hallazgo explica lo que sientes.',
          'En mayores de 50 años con una lesión meniscal degenerativa y artrosis leve o moderada, podemos considerar el PRP como parte del manejo del dolor. La finalidad es mejorar la función de esa rodilla.',
        ],
      },
      {
        heading: '¿Por qué aplicamos una sesión al mes durante cuatro meses?',
        body: [
          'Nuestro protocolo habitual contempla cuatro sesiones, una al mes, siempre que la evolución justifique continuar. Elegimos ese intervalo porque la respuesta de los tejidos se desarrolla durante 4 semanas y porque nos permite evaluar algo que importa al paciente: cuánto puede caminar, cómo baja las escaleras y cuánto dura el alivio antes de la siguiente cita.',
          'Después del ciclo inicial proponemos un control y refuerzo a los seis meses. Si hubo un beneficio claro y las molestias empiezan a regresar, evaluamos un refuerzo con el objetivo de mantener la mejoría.',
        ],
      },
      {
        heading: '¿Qué puedo hacer al día siguiente de la infiltración?',
        body: [
          'En nuestra experiencia, puede haber dolor local e hinchazón durante uno a tres días. El día del tratamiento indicamos reposo relativo. Al día siguiente, si te sientes cómodo, generalmente puedes caminar distancias cortas y retomar actividades cotidianas ligeras. Una jornada de oficina exige algo muy distinto que trabajar ocho horas de pie, cargar peso o jugar fútbol. Para esas actividades ajustamos el regreso según la zona tratada y la evolución. Durante las primeras 48 horas solemos evitar caminatas largas y esfuerzos intensos.',
          'Si ya recibiste plasma y sigues con dolor, mi primera recomendación es volver al diagnóstico. Trae tus radiografías, la resonancia si ya la tienes y, si es posible, el informe de las infiltraciones previas. Saber dónde te aplicaron el tratamiento, cuánto alivio sentiste y qué actividad sigue costándote nos ayuda a decidir juntos si tiene sentido volver a infiltrar y con qué objetivo.',
        ],
      },
    ],
    faqs: [
      {
        question: '¿El plasma rico en plaquetas hace crecer de nuevo el cartílago perdido?',
        answer:
          'No. No se ha demostrado que el PRP regenere el cartílago perdido. El objetivo clínico del PRP en artrosis de rodilla es aliviar el dolor y recuperar función: volver a caminar, bajar escaleras o levantarse con menos dificultad.',
      },
      {
        question: '¿En qué grado de artrosis se indica el PRP?',
        answer:
          'Lo consideramos principalmente en artrosis leve o moderada cuando el dolor sigue limitando actividades a pesar del ejercicio terapéutico. En artrosis severa o grado 4 con rodilla muy desviada recomendamos evaluar prótesis de rodilla.',
      },
      {
        question: '¿Cuántas sesiones de PRP para artrosis de rodilla se aplican?',
        answer:
          'Nuestro protocolo habitual contempla cuatro sesiones, una al mes, siempre que la evolución justifique continuar. Después del ciclo inicial proponemos control y refuerzo a los seis meses si las molestias regresan.',
      },
      {
        question: '¿Por qué sigo con dolor si ya me pusieron plasma en la rodilla?',
        answer:
          'Lo más frecuente es un diagnóstico incompleto: el dolor puede venir de un ligamento, un tendón, la membrana sinovial o el hueso subcondral, no del cartílago. Antes de repetir la infiltración conviene reevaluar el origen real del dolor, también revisando cadera y columna.',
      },
    ],
    closingCta: {
      title: 'Dr. Omar Pajares',
      body: 'Medicina Regenerativa y Dolor · Lima, Perú',
    },
  },

  // ============================================================
  // ARTÍCULO 2 — PRP para menisco roto
  // ============================================================
  {
    slug: 'plasma-rico-en-plaquetas-menisco-roto',
    title: 'Plasma rico en plaquetas para el menisco roto: ¿cuándo es posible evitar la cirugía?',
    shortTitle: 'PRP para menisco roto',
    excerpt:
      'No toda rotura de menisco requiere cirugía. Diferencio entre lesiones traumáticas y degenerativas, explico por qué operar a pacientes mayores de 50 años puede empeorar el dolor, y presento casos clínicos reales tratados con PRP y proloterapia.',
    category: 'Rodilla',
    keywords: [
      'menisco roto sin cirugía',
      'plasma rico en plaquetas menisco',
      'rotura de menisco tratamiento',
      'meniscectomía parcial',
      'dolor de rodilla mayor de 50 años',
      'proloterapia rodilla Lima',
      'lesión meniscal degenerativa',
    ],
    datePublished: DATE_PUBLISHED,
    author: AUTHOR,
    heroImage: '/images/blog/infiltracion-rodilla-prp-ecoguiada.jpg',
    heroImageAlt: 'Infiltración de rodilla guiada por ecografía: aplicación de plasma rico en plaquetas con control en tiempo real',
    heroImageCaption: 'La aplicación de PRP en rodilla se realiza bajo guía ecográfica para dirigir el tratamiento a la estructura lesionada.',
    sections: [
      {
        heading: 'Introducción',
        body: [
          'Muchos pacientes mayores de 50 años llegan a mi consultorio con dolor de rodilla, una resonancia magnética que muestra una rotura de menisco y una indicación de cirugía artroscópica.',
          'Sin embargo, una de las primeras preguntas que debemos hacernos es: ¿realmente el menisco roto es el responsable del dolor?',
          'A lo largo de mi experiencia clínica, he atendido a muchos pacientes que continuaban presentando dolor de rodilla después de haber sido operados del menisco. Algunos incluso referían que el dolor había aumentado después de la cirugía.',
          'Para entender por qué sucede esto y cuándo podemos utilizar tratamientos como el plasma rico en plaquetas (PRP) y la proloterapia, primero debemos diferenciar los tipos de lesiones meniscales.',
        ],
      },
      {
        heading: '¿Cuál es la diferencia entre una rotura de menisco traumática y una degenerativa?',
        body: [
          'No todas las roturas de menisco son iguales ni deben recibir el mismo tratamiento.',
          '**Rotura de menisco traumática** — Es frecuente en pacientes jóvenes y deportistas que sufren una lesión durante un partido de fútbol, un movimiento brusco de rotación de la rodilla o un accidente. En estos casos, el menisco puede encontrarse previamente sano y romperse como consecuencia de un traumatismo. Dependiendo del tipo de lesión, su localización y las características del paciente, puede estar indicada una cirugía para reparar y preservar el menisco.',
          '**Rotura de menisco degenerativa** — Es frecuente en pacientes mayores de 45 o 50 años. En estos casos, el menisco va perdiendo progresivamente sus propiedades mecánicas y su capacidad para soportar las cargas de la rodilla. Puede romperse al realizar actividades tan sencillas como bajar las escaleras, ponerse en cuclillas o levantarse de una silla. Incluso puede aparecer una rotura sin que el paciente recuerde haber sufrido algún traumatismo. Estas lesiones suelen formar parte de un proceso degenerativo que también puede afectar al cartílago, los ligamentos y otras estructuras de la rodilla. Es precisamente en este grupo de pacientes donde debemos evaluar las alternativas de tratamiento antes de indicar una cirugía.',
        ],
      },
      {
        heading: '¿Tener el menisco roto significa que esa es la causa del dolor?',
        body: [
          'No necesariamente.',
          'Los estudios de resonancia magnética han demostrado que muchas personas mayores de 50 años presentan lesiones meniscales sin tener dolor de rodilla. Esto significa que encontrar un menisco roto en una resonancia magnética no es suficiente para determinar el origen del dolor.',
          'Durante la evaluación de un paciente con una lesión meniscal degenerativa, debemos examinar otras estructuras:',
          '- Ligamento colateral medial.',
          '- Ligamento colateral lateral.',
          '- Ligamentos y estructuras capsulares que estabilizan la rodilla.',
          '- Inserciones de los tendones de la pata de ganso.',
          '- Tendón rotuliano y tendón cuadricipital.',
          '- Membrana sinovial.',
          '- Cartílago y hueso subcondral.',
          'También debemos descartar que el dolor provenga de la cadera o de la columna lumbar.',
          'Si realizamos una cirugía para retirar una parte del menisco, pero el dolor proviene de un ligamento, un tendón o de un proceso artrósico, es posible que el paciente continúe presentando las mismas molestias después de la operación.',
        ],
      },
      {
        heading: '¿Por qué una rotura de menisco puede producir artrosis de rodilla?',
        body: [
          'Los meniscos cumplen una función muy importante dentro de la articulación. Actúan distribuyendo las cargas entre el fémur y la tibia, absorbiendo parte de los impactos y contribuyendo a la estabilidad de la rodilla.',
          'Cuando un menisco pierde su capacidad funcional, aumenta la concentración de cargas sobre determinadas zonas del cartílago articular. Con el paso de los años, esto puede favorecer el desarrollo o la progresión de la artrosis de rodilla.',
          'El problema puede ser mayor cuando, además de existir una lesión meniscal, se retira quirúrgicamente una parte importante del menisco. Por esta razón, siempre que sea posible, debemos intentar preservar la mayor cantidad de tejido meniscal funcional.',
        ],
      },
      {
        heading: '¿Por qué una cirugía de menisco puede empeorar el dolor en pacientes mayores de 50 años?',
        body: [
          'La cirugía artroscópica de menisco, conocida como meniscectomía parcial, consiste en retirar una parte del menisco lesionado. En pacientes con lesiones degenerativas, especialmente cuando ya existe artrosis de rodilla, esta cirugía no siempre resuelve el problema.',
          'Al retirar una parte del menisco, disminuye la superficie disponible para distribuir las cargas dentro de la articulación. Esto puede incrementar la presión sobre el cartílago restante y favorecer la progresión del desgaste articular.',
          'Diversos estudios clínicos han demostrado que, en pacientes con roturas meniscales degenerativas, la meniscectomía parcial no ofrece, en promedio, mejores resultados clínicamente relevantes que un programa adecuado de rehabilitación.',
          'Por eso, en pacientes mayores de 50 años, la presencia de un menisco roto no debería ser por sí sola una indicación de cirugía. En mi práctica clínica he atendido pacientes que, después de una artroscopia de rodilla, continuaban presentando dolor al caminar, subir escaleras o permanecer de pie. En algunos casos, el dolor era incluso mayor que antes de la intervención.',
        ],
      },
      {
        heading: '¿Cómo funciona el tratamiento con plasma rico en plaquetas para el menisco roto?',
        body: [
          'El plasma rico en plaquetas es un tratamiento biológico que se obtiene de la propia sangre del paciente y contiene una concentración de plaquetas que liberan factores de crecimiento y otras moléculas relacionadas con los procesos de reparación tisular.',
          'En pacientes seleccionados con lesiones meniscales degenerativas, podemos utilizar el plasma rico en plaquetas con el objetivo de modular la inflamación, disminuir el dolor y mejorar la función de la rodilla.',
          'Sin embargo, nuestro tratamiento no se basa únicamente en realizar una infiltración dentro de la articulación. También evaluamos las estructuras que participan en la estabilidad de la rodilla.',
        ],
      },
      {
        heading: 'La importancia de tratar los ligamentos estabilizadores de la rodilla',
        body: [
          'Una de las funciones de los ligamentos es controlar los movimientos de la articulación y contribuir a una adecuada distribución de las cargas. Cuando encontramos alteraciones ligamentarias, dolor en sus inserciones o signos de inestabilidad, podemos considerar un tratamiento dirigido a estas estructuras.',
          'Nuestro abordaje se basa en los principios de la proloterapia, utilizando plasma rico en plaquetas o soluciones de dextrosa según las características del paciente.',
          '**1. Ligamento colateral medial** — Es uno de los principales estabilizadores de la región interna de la rodilla. En pacientes con lesiones degenerativas del menisco interno, es importante evaluar este ligamento y sus inserciones, ya que también pueden ser responsables del dolor en esa región.',
          '**2. Ligamento colateral lateral** — Participa en la estabilidad de la región externa de la rodilla y en el control de determinadas fuerzas que actúan sobre la articulación.',
          '**3. Estructuras capsulares y tendinosas** — La cápsula articular, los tendones y sus inserciones también pueden presentar alteraciones asociadas al proceso degenerativo de la rodilla.',
          'El objetivo de nuestro tratamiento es abordar las diferentes estructuras responsables del dolor, favorecer su recuperación funcional y mejorar las condiciones mecánicas de la articulación. La hipótesis terapéutica es que, al mejorar la función de los tejidos estabilizadores y complementar el tratamiento con rehabilitación, podemos reducir la sobrecarga de la rodilla.',
        ],
      },
      {
        heading: '¿Es necesario regenerar el menisco para que desaparezca el dolor?',
        body: [
          'No necesariamente. Un paciente puede presentar una mejoría importante del dolor y recuperar su capacidad para caminar, subir escaleras y realizar sus actividades cotidianas, aunque la rotura meniscal continúe siendo visible en la resonancia magnética.',
          'El objetivo del tratamiento no es obtener una resonancia magnética perfecta, sino recuperar la funcionalidad de la rodilla. Los resultados deben evaluarse principalmente mediante la disminución del dolor, la movilidad y la recuperación funcional del paciente.',
        ],
      },
      {
        heading: '¿En qué casos se debe operar un menisco roto?',
        body: [
          'Existen lesiones meniscales que pueden requerir un tratamiento quirúrgico.',
          '**Rotura de menisco en asa de balde** — Es una lesión en la que un fragmento del menisco puede desplazarse hacia el interior de la articulación e impedir que la rodilla se extienda completamente. Cuando existe un verdadero bloqueo mecánico de la rodilla, es necesaria una evaluación traumatológica para determinar la necesidad de cirugía. Siempre que sea posible, debe considerarse la reparación del menisco antes que su resección.',
          '**Menisco discoide sintomático** — El menisco discoide es una variante anatómica en la que el menisco presenta una forma diferente a la habitual. Algunas personas pueden tenerlo durante toda su vida sin presentar síntomas. Sin embargo, cuando presenta lesiones, inestabilidad, bloqueos articulares o dolor persistente, puede requerir un tratamiento quirúrgico que preserve la mayor cantidad posible de tejido meniscal.',
          '**Roturas meniscales traumáticas en pacientes jóvenes** — En pacientes jóvenes y deportistas con lesiones traumáticas reparables, la cirugía puede ser necesaria para preservar la función del menisco y proteger la articulación a largo plazo.',
          '**Roturas complejas que no mejoran con tratamientos conservadores** — Existen pacientes que continúan presentando dolor incapacitante o síntomas mecánicos importantes a pesar de haber realizado rehabilitación y otros tratamientos conservadores, incluidas infiltraciones cuando estén indicadas. En estos casos, puede considerarse una evaluación quirúrgica, siempre que exista una relación clara entre la lesión meniscal y los síntomas. La presencia de una rotura compleja en la resonancia magnética no constituye, por sí sola, una indicación de cirugía.',
          '**Roturas de la raíz meniscal** — Estas lesiones pueden comprometer considerablemente la capacidad del menisco para distribuir las cargas. En determinados pacientes, especialmente cuando no existe una artrosis avanzada, puede estar indicada una reparación quirúrgica para preservar la función meniscal.',
        ],
      },
      {
        heading: 'Casos clínicos de pacientes tratados con plasma rico en plaquetas',
        body: [
          '**Caso 1: paciente de 65 años que evitó una cirugía de menisco** — Una paciente de 65 años acudió a mi consultorio después de presentar dolor en la región interna de la rodilla al bajar las escaleras. Su resonancia magnética mostraba una rotura del menisco interno y le habían planteado realizar una cirugía artroscópica. Después de realizar nuestra evaluación, decidimos iniciar un tratamiento conservador con plasma rico en plaquetas. La paciente presentó una evolución favorable, recuperó su funcionalidad y permaneció sin dolor durante más de un año, sin necesidad de someterse a la cirugía.',
          '**Caso 2: paciente que continuaba con dolor después de una cirugía de menisco** — Atendí a un paciente de 38 años que había sido sometido a una meniscectomía parcial. Habían transcurrido cuatro meses desde la cirugía y continuaba presentando dolor de rodilla. Después de realizar una nueva evaluación, iniciamos un tratamiento con plasma rico en plaquetas. Tras cuatro sesiones, el paciente refirió una mejoría aproximada del 80 % de su dolor. Este caso nos recuerda que retirar la parte lesionada del menisco no siempre significa resolver todas las causas del dolor de rodilla.',
          '**Caso 3: paciente con menisco roto cuyo dolor provenía de la columna lumbar** — En otra oportunidad atendí a un paciente con dolor de rodilla y una resonancia magnética que mostraba una lesión meniscal. Sin embargo, durante la evaluación clínica encontramos hallazgos compatibles con un origen lumbar del dolor. Realizamos un tratamiento con plasma rico en plaquetas dirigido a las estructuras lumbares y el paciente refirió que el dolor de rodilla desapareció a los pocos días. La rotura meniscal era un hallazgo coincidente que no explicaba sus síntomas. Este caso demuestra por qué es tan importante realizar un diagnóstico adecuado antes de indicar una cirugía o una infiltración de rodilla.',
          'Los resultados descritos corresponden a experiencias clínicas individuales y no garantizan la misma respuesta en todos los pacientes.',
        ],
      },
      {
        heading: '¿Cuántas sesiones de plasma rico en plaquetas se necesitan para un menisco roto?',
        body: [
          'En nuestra práctica clínica, podemos plantear un protocolo de tres a cuatro sesiones, habitualmente separadas por un mes. El número de sesiones depende de diferentes factores:',
          '- Edad del paciente.',
          '- Grado de degeneración meniscal.',
          '- Presencia y grado de artrosis de rodilla.',
          '- Estado de los ligamentos estabilizadores.',
          '- Alineación de la rodilla.',
          '- Respuesta individual al tratamiento.',
        ],
      },
      {
        heading: '¿Por qué realizamos el tratamiento bajo guía ecográfica?',
        body: [
          'La ecografía musculoesquelética nos permite evaluar diferentes estructuras de la rodilla, como los ligamentos, los tendones, la cápsula articular, el derrame articular y determinadas alteraciones periféricas del menisco.',
          'Además, nos permite guiar la aplicación del plasma rico en plaquetas o la proloterapia hacia las estructuras seleccionadas durante la evaluación. La ecografía complementa la evaluación clínica y la resonancia magnética, pero no sustituye a esta última cuando necesitamos estudiar detalladamente una lesión meniscal.',
        ],
        image: {
          src: '/images/blog/sala-procedimientos-ecografia.jpg',
          alt: 'Sala de procedimientos del consultorio con equipo de ecografía musculoesquelética',
          caption: 'El ecógrafo permite seguir la punta de la aguja en tiempo real durante el procedimiento.',
          portrait: true,
        },
      },
    ],
    faqs: [
      {
        question: '¿Tener el menisco roto significa que ese es el origen del dolor?',
        answer:
          'No necesariamente. Muchas personas mayores de 50 años presentan lesiones meniscales en la resonancia sin tener dolor. Conviene evaluar ligamentos, tendones, cápsula, cartílago, hueso subcondral y descartar origen en cadera o columna lumbar antes de atribuir el dolor al menisco.',
      },
      {
        question: '¿La cirugía de menisco es necesaria en pacientes mayores de 50 años?',
        answer:
          'No siempre. En lesiones degenerativas, la meniscectomía parcial no ofrece, en promedio, mejores resultados clínicamente relevantes que un programa adecuado de rehabilitación. La rotura meniscal degenerativa no debería ser por sí sola una indicación de cirugía.',
      },
      {
        question: '¿Es necesario que el menisco se regenere para que desaparezca el dolor?',
        answer:
          'No. Un paciente puede mejorar notablemente el dolor y recuperar la función aunque la rotura siga visible en la resonancia. El objetivo del tratamiento es recuperar la funcionalidad, no obtener una resonancia perfecta.',
      },
      {
        question: '¿Cuántas sesiones de PRP se necesitan para un menisco roto?',
        answer:
          'En nuestra práctica planteamos un protocolo de tres a cuatro sesiones, separadas por un mes, ajustado según la edad, el grado de degeneración meniscal, la artrosis, el estado de los ligamentos y la respuesta individual.',
      },
    ],
    closingCta: {
      title: 'Tratamiento de menisco roto sin cirugía en Lima, Perú',
      body: 'Si tienes más de 50 años, te han diagnosticado una rotura de menisco y te han recomendado una cirugía, es importante determinar primero cuál es la verdadera causa de tu dolor. En nuestro consultorio realizamos una evaluación clínica y ecográfica para determinar si eres candidato a un tratamiento con plasma rico en plaquetas y proloterapia. No tratamos únicamente un menisco roto que aparece en una resonancia magnética. Tratamos las estructuras responsables del dolor del paciente.',
    },
  },

  // ============================================================
  // ARTÍCULO 3 — Hernia discal lumbar y PRP
  // ============================================================
  {
    slug: 'hernia-discal-lumbar-prp',
    title: 'Hernia discal lumbar y plasma rico en plaquetas: ¿en qué casos se puede tratar sin cirugía?',
    shortTitle: 'Hernia discal y PRP',
    excerpt:
      'Tener una hernia discal en la resonancia no significa que sea la causa del dolor ni que deba operarse. Explico qué estructuras evalúo antes de tratar con PRP y proloterapia lumbar, casos clínicos reales y cuándo sí está indicada la cirugía.',
    category: 'Columna',
    keywords: [
      'hernia discal lumbar tratamiento sin cirugía',
      'plasma rico en plaquetas columna',
      'dolor lumbar crónico Lima',
      'proloterapia lumbar',
      'dolor lumbar que irradia a la pierna',
      'hernia L5-S1 tratamiento',
      'medicina regenerativa columna Perú',
    ],
    datePublished: DATE_PUBLISHED,
    author: AUTHOR,
    heroImage: '/images/blog/modelo-columna-lumbar-hernia-discal.jpg',
    heroImageAlt: 'El Dr. Omar Pajares explica una hernia discal lumbar con un modelo anatómico de columna vertebral',
    heroImageCaption: 'El modelo anatómico de columna ayuda a explicar dónde está la hernia y qué estructuras rodean al disco.',
    sections: [
      {
        heading: 'Introducción',
        body: [
          'Muchos pacientes llegan a mi consultorio con una resonancia magnética que muestra una hernia discal lumbar y con el temor de tener que someterse a una cirugía de columna.',
          'Sin embargo, tener una hernia discal no significa necesariamente que esta sea la responsable del dolor ni que tenga que ser operada.',
          'A lo largo de mi experiencia clínica, he atendido pacientes con hernias discales que habían recibido múltiples tratamientos, infiltraciones, radiofrecuencia y fisioterapia, sin conseguir una mejoría satisfactoria. En muchos de estos casos, el problema estaba en que no se habían evaluado adecuadamente las estructuras que rodean y estabilizan las vértebras.',
        ],
      },
      {
        heading: '¿Todas las hernias discales producen dolor?',
        body: [
          'No. Existen personas que tienen hernias discales y no presentan ningún tipo de molestia. Esto nos demuestra que el tamaño de una hernia discal no siempre guarda relación con la intensidad del dolor.',
          'Cuando evaluamos a un paciente con dolor lumbar, debemos analizar diferentes estructuras:',
          '- Ligamentos estabilizadores de las vértebras.',
          '- Ligamentos intertransversos.',
          '- Ligamentos supraespinosos e interespinosos.',
          '- Ligamentos iliolumbares.',
          '- Articulaciones facetarias y sus cápsulas.',
          '- Inserciones tendinosas y musculares.',
          '- Raíces nerviosas.',
          'Estas estructuras pueden generar dolor independientemente de la hernia discal que aparece en la resonancia magnética. Por eso, el tratamiento no debe dirigirse únicamente al disco intervertebral, sino a identificar las estructuras responsables de los síntomas del paciente.',
        ],
      },
      {
        heading: '¿En qué casos se puede aplicar plasma rico en plaquetas para una hernia discal?',
        body: [
          'El tratamiento con plasma rico en plaquetas (PRP) y proloterapia puede considerarse en pacientes seleccionados que presentan dolor lumbar persistente, asociado o no a una hernia discal, especialmente cuando no existe un déficit neurológico progresivo.',
          'Algunos de los síntomas que evaluamos son:',
          '- Dolor lumbar al permanecer mucho tiempo sentado.',
          '- Dolor al levantarse de una silla.',
          '- Dolor al caminar o permanecer de pie.',
          '- Dolor lumbar al realizar determinados movimientos.',
          '- Dolor irradiado hacia los glúteos, la cadera o las piernas.',
          '- Episodios recurrentes de dolor lumbar.',
          '- Dolor persistente a pesar de haber recibido fisioterapia u otros tratamientos conservadores.',
          'Es importante diferenciar el dolor irradiado de un compromiso neurológico significativo. Un paciente puede presentar dolor hacia la pierna sin necesariamente tener una pérdida de fuerza muscular o una lesión neurológica progresiva.',
        ],
      },
      {
        heading: '¿Cómo funciona el tratamiento con plasma rico en plaquetas y proloterapia lumbar?',
        body: [
          'El tratamiento que realizamos se basa en los principios de la proloterapia y en la identificación de puntos anatómicos específicos que participan en la estabilidad de la columna lumbar.',
          'La proloterapia utiliza habitualmente soluciones de dextrosa, mientras que el plasma rico en plaquetas se obtiene de la propia sangre del paciente. Ambos tratamientos tienen mecanismos biológicos diferentes, aunque pueden compartir objetivos terapéuticos.',
          'Mediante la evaluación clínica y ecográfica, identificamos las estructuras que podrían estar contribuyendo al dolor.',
          '**1. Ligamentos estabilizadores de las vértebras** — Los ligamentos ayudan a controlar los movimientos entre las vértebras y contribuyen a la estabilidad de la columna. Cuando estas estructuras están lesionadas o sometidas a una sobrecarga repetitiva, pueden convertirse en una fuente de dolor lumbar. El objetivo del tratamiento es favorecer los procesos de reparación tisular y mejorar la función de estas estructuras.',
          '**2. Ligamentos intertransversos** — Estos ligamentos conectan las apófisis transversas de las vértebras y contribuyen al control de los movimientos laterales de la columna. Son estructuras que evaluamos cuando sospechamos que existe un componente ligamentario en el dolor lumbar.',
          '**3. Articulaciones facetarias** — Las articulaciones facetarias se encuentran en la parte posterior de la columna vertebral y participan en la distribución de las cargas y el control del movimiento. Pueden ser responsables de dolor lumbar y, en algunos casos, de dolor referido hacia los glúteos o las extremidades inferiores. Cuando encontramos signos clínicos compatibles con dolor facetario, podemos considerar un tratamiento dirigido a estas articulaciones o a sus estructuras periarticulares.',
        ],
        image: {
          src: '/images/blog/campana-flujo-laminar-prp.jpg',
          alt: 'Preparación del plasma rico en plaquetas en campana de flujo laminar para garantizar la esterilidad',
          caption: 'El PRP se procesa en campana de flujo laminar para mantener la esterilidad de la muestra.',
        },
      },
      {
        heading: '¿Es necesario eliminar la hernia discal para que desaparezca el dolor?',
        body: [
          'No necesariamente. Uno de los objetivos de nuestro tratamiento es mejorar las condiciones funcionales de la columna lumbar, tratando las estructuras que generan dolor y que participan en su estabilidad.',
          'Si una parte importante del dolor proviene de los ligamentos, las articulaciones facetarias o las inserciones musculares, tratar estas estructuras puede reducir los síntomas, aunque la hernia discal continúe siendo visible en la resonancia magnética.',
          'La hipótesis terapéutica es que, al mejorar la función y la estabilidad de la columna, podemos disminuir la sobrecarga mecánica y la irritación de los tejidos circundantes.',
          'El plasma rico en plaquetas no tiene como objetivo hacer desaparecer la hernia discal ni descomprimir directamente una raíz nerviosa. Nuestro objetivo principal es que el paciente recupere su movilidad, disminuya el dolor y pueda realizar nuevamente sus actividades cotidianas.',
        ],
      },
      {
        heading: 'Casos clínicos: pacientes tratados con plasma rico en plaquetas lumbar',
        body: [
          '**Caso 1: paciente de 45 años con hernia discal L5-S1 y dolor al sentarse** — Atendí a un paciente de 45 años que presentaba una hernia discal L5-S1 y dolor intenso al permanecer sentado. Ya le habían realizado un bloqueo lumbar sin conseguir resultados satisfactorios. Además, había recibido un diagnóstico de bursitis trocantérica. Cuando llegó al consultorio, calificaba su dolor en 8 de 10. Después de realizar una evaluación clínica y determinar las estructuras que podían estar contribuyendo a sus síntomas, iniciamos el tratamiento con plasma rico en plaquetas lumbar. Después de la primera sesión, el paciente refirió una disminución del dolor de 8 a 3 sobre 10.',
          '**Caso 2: paciente de 35 años con dolor de cadera de origen lumbar** — Una paciente de 35 años acudió al consultorio por un dolor persistente en la región lateral de la cadera. Anteriormente le habían diagnosticado una bursitis trocantérica y le habían realizado una infiltración con corticoides, sin obtener mejoría. Durante nuestra evaluación encontramos hallazgos compatibles con un origen lumbar del dolor, en el contexto de una hernia discal. Realizamos un tratamiento con plasma rico en plaquetas lumbar bajo guía ecográfica y la paciente refirió la desaparición del dolor. Este caso demuestra la importancia de evaluar la columna lumbar cuando un tratamiento dirigido exclusivamente a la cadera no ofrece resultados.',
          '**Caso 3: paciente de 30 años con hernia discal y dificultad para caminar** — Una paciente de 30 años comenzó a presentar dolor lumbar, dolor irradiado y adormecimiento en la pierna izquierda después de un viaje prolongado en bus. El dolor era tan intenso que no podía caminar más de un par de cuadras sin tener que detenerse. Le habían realizado una radiofrecuencia en Arequipa, con una mejoría temporal de aproximadamente un mes. También había recibido tratamiento farmacológico, pero las molestias persistían. Su resonancia magnética mostraba una hernia discal L5-S1. Después de la evaluación correspondiente, iniciamos un tratamiento con plasma rico en plaquetas lumbar. Tras la primera sesión, la paciente refirió que su dolor había disminuido a una intensidad de 1 a 2 sobre 10.',
          'Estos casos corresponden a experiencias clínicas individuales. Los resultados pueden variar según el diagnóstico, las características del paciente y la causa del dolor.',
        ],
      },
      {
        heading: '¿En qué casos no está indicado este tratamiento?',
        body: [
          'No todos los pacientes con hernia discal son candidatos a un tratamiento con plasma rico en plaquetas o proloterapia. Existen situaciones que requieren una evaluación especializada de columna, especialmente cuando encontramos:',
          '- Pérdida progresiva de fuerza muscular.',
          '- Pie caído.',
          '- Alteraciones importantes de la sensibilidad.',
          '- Compresión neurológica significativa.',
          '- Pérdida del control de la vejiga o del intestino.',
          '- Adormecimiento en la región perineal.',
          'Los últimos dos síntomas pueden indicar un síndrome de cauda equina y requieren atención médica de emergencia.',
          'También existen pacientes con dolor radicular incapacitante y persistente que, pese a no presentar un déficit motor, podrían beneficiarse de una evaluación quirúrgica. La decisión debe tomarse a partir de la evaluación clínica y neurológica, complementada con los estudios de imágenes y, cuando esté indicado, una electromiografía.',
        ],
      },
      {
        heading: '¿Por qué realizamos el tratamiento bajo guía ecográfica?',
        body: [
          'La ecografía musculoesquelética nos permite identificar diferentes referencias anatómicas de la columna lumbar, visualizar tejidos blandos y guiar la aplicación del tratamiento en estructuras seleccionadas. Esto nos ayuda a realizar procedimientos dirigidos, en lugar de aplicar infiltraciones de manera indiscriminada.',
          'Dependiendo de la profundidad y del tipo de estructura que se desea tratar, pueden ser necesarias otras técnicas de guía por imágenes.',
        ],
      },
      {
        heading: '¿Cuántas sesiones de plasma rico en plaquetas se necesitan?',
        body: [
          'El número de sesiones depende de las estructuras afectadas, el tiempo de evolución del dolor y la respuesta individual del paciente.',
          'En nuestra práctica clínica podemos plantear un protocolo de tres a cuatro sesiones, habitualmente separadas por aproximadamente un mes, ajustándolo según la evolución. El tratamiento debe complementarse con ejercicios de fortalecimiento, rehabilitación y medidas destinadas a mejorar la función de la columna lumbar.',
        ],
      },
    ],
    faqs: [
      {
        question: '¿Tener una hernia discal significa que hay que operarse?',
        answer:
          'No. Hay personas con hernias discales que no tienen ningún dolor, y el tamaño de la hernia no siempre se relaciona con la intensidad del dolor. Lo importante es identificar qué estructura genera los síntomas antes de decidir un tratamiento.',
      },
      {
        question: '¿Cuándo NO está indicado el PRP lumbar?',
        answer:
          'Cuando hay pérdida progresiva de fuerza, pie caído, alteraciones importantes de sensibilidad, compresión neurológica significativa, pérdida del control de vejiga o intestino, o adormecimiento perineal. Estos dos últimos pueden indicar síndrome de cauda equina y requieren atención de emergencia.',
      },
      {
        question: '¿El PRP hace desaparecer la hernia discal?',
        answer:
          'No. El PRP no busca eliminar la hernia ni descomprimir la raíz nerviosa. Su objetivo es mejorar la función y la estabilidad de la columna, tratando ligamentos, articulaciones facetarias e inserciones musculares para reducir el dolor y recuperar la movilidad.',
      },
      {
        question: '¿Cuántas sesiones de PRP lumbar se necesitan?',
        answer:
          'En nuestra práctica planteamos un protocolo de tres a cuatro sesiones, separadas por aproximadamente un mes, ajustado según la evolución. El tratamiento debe complementarse con ejercicios de fortalecimiento y rehabilitación.',
      },
    ],
    closingCta: {
      title: 'Tratamiento de hernia discal sin cirugía en Lima, Perú',
      body: 'Si tienes una hernia discal lumbar y continúas presentando dolor a pesar de haber recibido diferentes tratamientos, es importante determinar si tus síntomas realmente provienen de la hernia o de otras estructuras de la columna. En nuestro consultorio realizamos una evaluación clínica, neurológica y ecográfica para identificar el posible origen del dolor y determinar si eres candidato a un tratamiento con plasma rico en plaquetas o proloterapia. No tratamos únicamente una resonancia magnética. Tratamos al paciente y buscamos identificar la verdadera causa de su dolor.',
    },
  },
];

/** Helper: obtener un post por slug */
export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

/** Helper: obtener posts relacionados (misma categoría, excluyendo el actual) */
export function getRelatedPosts(currentSlug: string, limit = 2): BlogPost[] {
  const current = getPostBySlug(currentSlug);
  if (!current) return [];
  return blogPosts
    .filter((p) => p.slug !== currentSlug && p.category === current.category)
    .slice(0, limit);
}
