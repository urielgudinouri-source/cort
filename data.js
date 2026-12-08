/*
  CONTENIDO EDITABLE DE LA MUESTRA
  --------------------------------
  1) Cambia el nombre de cada grupo y su especialidad.
  2) Sustituye los integrantes y los datos de los equipos.
  3) Pega el enlace del video en videoUrl (YouTube, Vimeo o archivo .mp4).
  4) La cantidad de cortometrajes se controla con semester:
     "1.º semestre" y "3.º semestre" = 4 cortometrajes por grupo.
     "5.º semestre" = 1 cortometraje por grupo.
  No necesitas instalar librerías ni ejecutar un servidor: abre index.html.
*/

window.SHOWCASE_DATA = {
  platform: {
    title: "FUERA DE CUADRO",
    creator: "Nombre del creador",
    institution: "Nombre de la institución",
    edition: "EDICIÓN 2026",
    madeBy: "5.º de Computación",
    school: "IPIC",
    tagline: "No todas las historias caben en el encuadre.",
    description: "Una muestra de cortometrajes creada por estudiantes que observan el mundo desde ángulos distintos. Explora seis grupos, descubre sus proyectos y encuentra nuevas formas de mirar lo cotidiano."
  },
  groups: [
    {
      id: "grupo-1", number: "01", name: "Comp", semester: "1.º semestre",
      specialty: "Computación", accent: "coral",
      intro: "Primeras ideas, primeras cámaras y nuevas maneras de narrar. Este espacio reúne cuatro historias que comienzan a tomar forma.",
      teamLabel: "Equipo por registrar",
      films: [
        { title: "Fuera de foco", description: "Una historia sobre aquello que pasa desapercibido cuando miramos demasiado rápido. Sustituye este texto por la sinopsis del equipo.", team: "Equipo 01", members: ["Integrante 1", "Integrante 2", "Integrante 3"], genre: "Drama", runtime: "Por definir", videoUrl: "../videos/dos.mp4", art: "eye" },
        { title: "Un minuto después", description: "Una decisión pequeña puede cambiar la forma en que recordamos un día entero. Agrega aquí la descripción real del cortometraje.", team: "Equipo 02", members: ["Integrante 1", "Integrante 2", "Integrante 3"], genre: "Ficción", runtime: "Por definir", videoUrl: "../videos/fort.mp4", art: "clock" },
        { title: "La última señal", description: "Entre mensajes, silencios y coincidencias, una señal intenta llegar a su destino. Reemplaza esta sinopsis con la definitiva.", team: "Equipo 03", members: ["Integrante 1", "Integrante 2", "Integrante 3"], genre: "Suspenso", runtime: "Por definir", videoUrl: "../videos/tres.mp4", art: "signal" },
        { title: "Pequeños universos", description: "Un recorrido por los detalles que hacen extraordinario un lugar común. Completa esta descripción con la propuesta del equipo.", team: "Equipo 04", members: ["Integrante 1", "Integrante 2", "Integrante 3"], genre: "Experimental", runtime: "Por definir", videoUrl: "../videos/videoplayback.mp4", art: "orbit" }
      ]
    },
    {
      id: "grupo-2", number: "01", name: "Ejec", semester: "1.º semestre",
      specialty: "Ejecutivo Bilingue", accent: "violet",
      intro: "Cuatro piezas audiovisuales que convierten observaciones cotidianas en relatos propios. Conoce a sus equipos y sus procesos creativos.",
      films: [
        { title: "Ecos de papel", description: "Una idea que parecía olvidada vuelve a cobrar sentido. Añade aquí la sinopsis oficial.", team: "Equipo 05", members: ["Integrante 1", "Integrante 2", "Integrante 3"], genre: "Drama", runtime: "Por definir", videoUrl: "", art: "paper" },
        { title: "La habitación azul", description: "Un espacio puede guardar mucho más que objetos. Sustituye esta descripción por la del cortometraje.", team: "Equipo 06", members: ["Integrante 1", "Integrante 2", "Integrante 3"], genre: "Misterio", runtime: "Por definir", videoUrl: "", art: "room" },
        { title: "Modo avión", description: "Desconectarse también puede ser el comienzo de algo. Agrega la sinopsis real del proyecto.", team: "Equipo 07", members: ["Integrante 1", "Integrante 2", "Integrante 3"], genre: "Comedia", runtime: "Por definir", videoUrl: "", art: "plane" },
        { title: "Lo que no dijimos", description: "Hay conversaciones que continúan incluso después del silencio. Completa con la descripción del equipo.", team: "Equipo 08", members: ["Integrante 1", "Integrante 2", "Integrante 3"], genre: "Drama", runtime: "Por definir", videoUrl: "", art: "voice" }
      ]
    },
    {
      id: "grupo-3", number: "03", name: "Comp", semester: "3.º semestre",
      specialty: "Computación", accent: "lime",
      intro: "Miradas que experimentan con el lenguaje audiovisual. Cuatro cortometrajes, cuatro decisiones creativas y una misma pantalla.",
      films: [
        { title: "Frecuencia cero", description: "Una frecuencia inesperada altera la rutina de quienes logran escucharla. Sinopsis de ejemplo: reemplázala por la real.", team: "Equipo 09", members: ["Integrante 1", "Integrante 2", "Integrante 3"], genre: "Ciencia ficción", runtime: "Por definir", videoUrl: "", art: "wave" },
        { title: "Entre líneas", description: "Una historia construida a partir de lo que se escribe y lo que se calla. Agrega la sinopsis definitiva.", team: "Equipo 10", members: ["Integrante 1", "Integrante 2", "Integrante 3"], genre: "Drama", runtime: "Por definir", videoUrl: "", art: "lines" },
        { title: "Punto de retorno", description: "Volver al inicio no siempre significa repetir el mismo camino. Sustituye este texto con la descripción real.", team: "Equipo 11", members: ["Integrante 1", "Integrante 2", "Integrante 3"], genre: "Suspenso", runtime: "Por definir", videoUrl: "", art: "return" },
        { title: "La ciudad invisible", description: "Un retrato de los lugares y personas que suelen quedar fuera de nuestra mirada. Completa la sinopsis del equipo.", team: "Equipo 12", members: ["Integrante 1", "Integrante 2", "Integrante 3"], genre: "Documental", runtime: "Por definir", videoUrl: "", art: "city" }
      ]
    },
    {
      id: "grupo-4", number: "03", name: "Ejec", semester: "3.º semestre",
      specialty: "Ejecutivo Bilingue", accent: "blue",
      intro: "Propuestas que exploran el ritmo, la atmósfera y el punto de vista. Descubre los cuatro proyectos de este grupo.",
      films: [
        { title: "Después de la lluvia", description: "Cuando todo parece terminar, el paisaje ofrece otra perspectiva. Reemplaza esta sinopsis por la real.", team: "Equipo 13", members: ["Integrante 1", "Integrante 2", "Integrante 3"], genre: "Drama", runtime: "Por definir", videoUrl: "", art: "rain" },
        { title: "Manual para desaparecer", description: "Una búsqueda que empieza con una ausencia y termina con una pregunta. Agrega la descripción oficial.", team: "Equipo 14", members: ["Integrante 1", "Integrante 2", "Integrante 3"], genre: "Misterio", runtime: "Por definir", videoUrl: "", art: "vanish" },
        { title: "La misma calle", description: "Un mismo escenario puede contener historias completamente distintas. Completa con el texto del equipo.", team: "Equipo 15", members: ["Integrante 1", "Integrante 2", "Integrante 3"], genre: "Documental", runtime: "Por definir", videoUrl: "", art: "street" },
        { title: "27 segundos", description: "Una cuenta regresiva pone a prueba una decisión. Sustituye este ejemplo por la sinopsis real.", team: "Equipo 16", members: ["Integrante 1", "Integrante 2", "Integrante 3"], genre: "Acción", runtime: "Por definir", videoUrl: "", art: "count" }
      ]
    },
    {
      id: "grupo-5", number: "05", name: "Comp", semester: "5.º semestre",
      specialty: "Computación", accent: "gold",
      intro: "Una producción central concentra la propuesta audiovisual del grupo. Una historia, una visión y un proyecto para recordar.",
      films: [
        { title: "La última toma", description: "Una sola producción reúne el trabajo creativo y técnico del grupo. Sustituye esta sinopsis por la descripción oficial del cortometraje.", team: "Equipo 17", members: ["Integrante 1", "Integrante 2", "Integrante 3", "Integrante 4"], genre: "Cortometraje", runtime: "Por definir", videoUrl: "", art: "lasttake" }
      ]
    },
    {
      id: "grupo-6", number: "05", name: "Ejec", semester: "5.º semestre",
      specialty: "Ejecutivo Bilingue", accent: "pink",
      intro: "El cierre de la muestra llega con una producción que representa la visión del grupo. Conoce a sus realizadores y su cortometraje.",
      films: [
        { title: "Todo lo que queda", description: "Una historia que invita a mirar de nuevo aquello que creíamos conocer. Añade aquí la sinopsis real del cortometraje.", team: "Equipo 18", members: ["Integrante 1", "Integrante 2", "Integrante 3", "Integrante 4"], genre: "Cortometraje", runtime: "Por definir", videoUrl: "", art: "remains" }
      ]
    }
  ]
};
