/**
 * Datos del cuestionario: 20 preguntas, 4 respuestas cada una.
 * Marca exactamente una respuesta con correct: true y las otras tres con correct: false.
 * Puedes reordenar las respuestas; en pantalla se mezclan al azar.
 *
 * Opcional: "video" — ruta relativa al index.html (ej. "vids/1.mp4"), URL directa a vídeo o
 * enlace de YouTube (watch o youtu.be).
 */
window.QUIZ_QUESTIONS = [
  {
    text: "",
    video: "vids/1.mp4",
    answers: [
      { text: "Respuesta correcta de ejemplo", correct: false },
      { text: "Opción incorrecta A", correct: false },
      { text: "Opción incorrecta B", correct: false },
      { text: "Opción incorrecta C", correct: true },
    ],
  },
  {
    text: "",
    video: "vids/2.mp4",
    answers: [
      { text: "Incorrecta", correct: false },
      { text: "Correcta de ejemplo", correct: true },
      { text: "Incorrecta", correct: false },
      { text: "Incorrecta", correct: false },
    ],
  },
  {
    text: "",
    video: "vids/3.mp4",
    answers: [
      { text: "Incorrecta", correct: false },
      { text: "Incorrecta", correct: false },
      { text: "Correcta de ejemplo", correct: true },
      { text: "Incorrecta", correct: false },
    ],
  },
  {
    text: "",
    video: "vids/4.mp4",
    answers: [
      { text: "Correcta de ejemplo", correct: true },
      { text: "Incorrecta", correct: false },
      { text: "Incorrecta", correct: false },
      { text: "Incorrecta", correct: false },
    ],
  },
  {
    text: "",
    video: "vids/5.mp4",
    answers: [
      { text: "Incorrecta", correct: false },
      { text: "Correcta de ejemplo", correct: true },
      { text: "Incorrecta", correct: false },
      { text: "Incorrecta", correct: false },
    ],
  },
  {
    text: "",
    video: "vids/6.mp4",
    answers: [
      { text: "Incorrecta", correct: false },
      { text: "Incorrecta", correct: false },
      { text: "Incorrecta", correct: false },
      { text: "Correcta de ejemplo", correct: true },
    ],
  },
  {
    text: "",
    video: "vids/7.mp4",
    answers: [
      { text: "Correcta de ejemplo", correct: true },
      { text: "Incorrecta", correct: false },
      { text: "Incorrecta", correct: false },
      { text: "Incorrecta", correct: false },
    ],
  },
  {
    text: "",
    video: "vids/8.mp4",
    answers: [
      { text: "Incorrecta", correct: false },
      { text: "Correcta de ejemplo", correct: true },
      { text: "Incorrecta", correct: false },
      { text: "Incorrecta", correct: false },
    ],
  },
  {
    text: "",
    video: "vids/9.mp4",
    answers: [
      { text: "Incorrecta", correct: false },
      { text: "Incorrecta", correct: false },
      { text: "Correcta de ejemplo", correct: true },
      { text: "Incorrecta", correct: false },
    ],
  },
  {
    text: "",
    video: "vids/10.mp4",
    answers: [
      { text: "Correcta de ejemplo", correct: true },
      { text: "Incorrecta", correct: false },
      { text: "Incorrecta", correct: false },
      { text: "Incorrecta", correct: false },
    ],
  },
];

/**
 * Ronda Precio: 10 preguntas con una cifra objetivo por cada una.
 * Los participantes escriben un número y gana 1 punto quien más se acerque.
 * Vídeo por defecto: vids/p1.mp4, vids/p2.mp4, ... (también .webm con el mismo nombre).
 * Opcional: "video" para forzar una URL o archivo (misma lógica que en QUIZ_QUESTIONS).
 */
window.PRICE_QUESTIONS = [
  { text: "Precio de ejemplo 1.", value: 680.00 },
  { text: "Precio de ejemplo 2.", value: 2695.00 },
  { text: "Precio de ejemplo 3.", value: 7500.00 },
  { text: "Precio de ejemplo 4.", value: 801.00 },
  { text: "Precio de ejemplo 5.", value: 65.00 },
  { text: "Precio de ejemplo 6.", value: 6.80 },
  { text: "Precio de ejemplo 7.", value: 504.93 },
  { text: "Precio de ejemplo 8.", value: 606.98 },
  { text: "Precio de ejemplo 9.", value: 62831853071750.00 },
  { text: "Precio de ejemplo 10.", value: 1025.00 },
];

/**
 * Ronda Ahorcado: 5 palabras clave.
 * Cada acierto suma 1 punto y cada fallo resta 1 punto.
 * Vídeo por palabra (orden fijo): vids/A1.mp4, vids/A2.mp4, … (también .webm con el mismo nombre).
 */
window.HANGMAN_WORDS = [
  { word: "MI GRAN NOCHE" },
  { word: "LA TOSTADORA VALIENTE" },
  { word: "OCHO APELLIDOS VASCOS" },
  { word: "BEN HUR" },
  { word: "NIGHT OF THE DAY OF THE DAWN OF THE SON OF THE BRIDE OF THE RETURN OF THE REVENGE OF THE TERROR OF THE ATTACK OF THE EVIL MUTANT HELLBOUND FLESHING SUBHUMANOID ZOMBIFIED LIVING DEAD PART TWO TWO IN SHOCKING 2D" },
];

/**
 * Ronda Eleccion: pregunta de respuesta libre + votos del resto.
 * - El jugador que responde suma +3 si acierta.
 * - Si acierta, cada jugador en "A favor" suma +1.
 * - Si falla, cada jugador en "En contra" suma +1.
 *
 * Puedes usar "answers" con varias respuestas validas.
 */
window.ELECTION_QUESTIONS = [
  { text: "En el ajedrez, ¿en que casilla empieza la dama del primer jugador?", answers: ["blanca"] },
  { text: "¿El Raichu de Alola tiene un color mas oscuro o claro que el original?.", answers: ["oscuro"] },
  { text: "¿Quien invento la primera lavadora electrica era hombre o mujer?", answers: ["hombre"] },
  { text: "¿Sin contar la consola Switch de Nintendo, cual ha sido su consola mas vendida, una portatil o una de sobremesa?", answers: ["portatil"] },
  { text: "¿Quien invento la World Wide Web (el internet de hoy en dia), Inglaterra o Alemania?", answers: ["inglaterra"] },
  { text: "¿En que año fue el primer Eurovision, 1954 o 1956?", answers: ["1956"] },
  { text: "¿Cuantas comunidades autónomas hay en España, par o impar?", answers: ["impar"] },
  { text: "¿Cuantas barras inclinadas tiene el logo de Adidas, tres o cuatro?", answers: ["tres"] },
  { text: "Cuantas veces a ganado Eurovision España, una cantidad par o impar", answers: ["par"] },
  { text: "Cuantos dedos tienen los personajes de los Simpsons en los pies, cuatro o cinco?", answers: ["cuatro"] },
  { text: "¿El manga de Dragon Ball Z tiene mas o menos de 500 capitulos?", answers: ["mas"] },
  { text: "Hay mas o menos de 120 elementos en la tabla periodica", answers: ["menos"] },
];

/**
 * Ronda Rosco (Pasapalabra): turnos entre todos los jugadores.
 * - Todas las vueltas: 30 s por respuesta. Desde la segunda vuelta: pista musical (music/<LETRA>.mp3) al inicio de cada turno. Empieza quien tenga menos puntos.
 * - Acierto: +3 por letra; fallo o tiempo agotado: -1.
 * - Pasapalabra: pasa letra y turno sin quitar punto; fallo o tiempo agotado: -1 y letra fallada (amarillo).
 * - Solo hay dos vueltas: al acabar la segunda vuelta (o si todas las letras quedan correctas), termina la prueba.
 * - Las letras con skipped: true (K, R, W, X) salen ya marcadas como hechas (en rosa) y se saltan.
 */
window.ROSCO_LETTERS = [
  {
    letter: "A",
    clue: "Dos palabras. Plegaria o rezo dedicado a la Virgen.",
    answers: ["ave maria"],
  },
  {
    letter: "B",
    clue: "Cuatro palabras. Canción lenta y melancólica de un instrumento musical de viento metal.",
    answers: ["balada de la trompeta"],
  },
  {
    letter: "C",
    clue: "Cuatro palabras. De la misma manera en que te quiero.",
    answers: ["como yo te amo"],
  },
  {
    letter: "D",
    clue: "Cuatro palabras. Comenten o hablen lo que hablen los demás.",
    answers: ["digan lo que digan"],
  },
  {
    letter: "E",
    clue: "Dos palabras. Sentir amor o estar prendado de alguien.",
    answers: ["estar enamorado"],
  },
  {
    letter: "F",
    clue: "Tres palabras. Cara a cara ante el cristal que refleja tu imagen.",
    answers: ["frente al espejo"],
  },
  {
    letter: "G",
    clue: "Cuatro palabras. Gratitud o reconocimiento hacia la existencia.",
    answers: ["gracias a la vida"],
  },
  {
    letter: "H",
    clue: "Tres palabras. Conversemos o charlemos sobre el afecto y la pasión.",
    answers: ["hablemos del amor"],
  },
  {
    letter: "I",
    clue: "Dos palabras. Innumerables o interminables danzas.",
    answers: ["infinitos bailes"],
  },
  {
    letter: "J",
    clue: "Cinco palabras. Prometo solemnemente que jamás regresaré.",
    answers: ["juro que nunca volveré"],
  },
  {
    letter: "K",
    clue: "",
    answers: [""],
    skipped: true,
  },
  {
    letter: "L",
    clue: "Dos palabras. La oscuridad o el periodo entre el atardecer y el amanecer.",
    answers: ["la noche"],
  },
  {
    letter: "M",
    clue: "Tres palabras. Mi fabulosa o extraordinaria velada.",
    answers: ["mi gran noche"],
  },
  {
    letter: "N",
    clue: "Dos palabras. No regreses ni retornes.",
    answers: ["no vuelva"],
  },
  {
    letter: "O",
    clue: "Una palabra. Amor propio, dignidad o soberbia, pero metalico.",
    answers: ["orgullo de metal"],
  },
  {
    letter: "P",
    clue: "Una palabra. Reflexiónalo o medítalo.",
    answers: ["piensalo"],
  },
  {
    letter: "Q",
    clue: "Tres palabras. Qué conoce o entiende ninguna persona.",
    answers: ["que sabe nadie"],
  },
  {
    letter: "R",
    clue: "",
    answers: [""],
    skipped: true,
  },
  {
    letter: "S",
    clue: "Cinco palabras. En caso de que un cariño o romance se marche.",
    answers: ["si un amor se va"],
  },
  {
    letter: "T",
    clue: "Dos palabras. Palpo o rozo un tronco cortado.",
    answers: ["toco madera"],
  },
  {
    letter: "U",
    clue: "Tres palabras. Una jornada adicional o veinticuatro horas extra.",
    answers: ["un dia mas"],
  },
  {
    letter: "V",
    clue: "Tres palabras. Comienza o inicia de nuevo.",
    answers: ["vuelve a empezar"],
  },
  {
    letter: "W",
    clue: "",
    answers: [""],
    skipped: true,
  },
  {
    letter: "X",
    clue: "",
    answers: [""],
    skipped: true,
  },
  {
    letter: "Y",
    clue: "Tres palabras. Mi persona es ese individuo.",
    answers: ["yo soy aquel"],
  },
  {
    letter: "Z",
    clue: "Dos palabras. Baile y cante tradicional calé.",
    answers: ["zorongo gitano"],
  },
];
