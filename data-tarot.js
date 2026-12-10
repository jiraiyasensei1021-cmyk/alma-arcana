const RW_BASE = 'https://raw.githubusercontent.com/mixvlad/TarotCards/main/tarot/rider-waite/full/';

const MAJOR_NAMES = [
  ['El Loco','00_Fool.jpg','Urano / Aire','Comienzos, inocencia y confianza ante lo desconocido.','Imprudencia, falta de planificación y riesgo innecesario.','Un viajero al borde del precipicio simboliza fe y libertad.'],
  ['El Mago','01_Magician.jpg','Mercurio / Aire','Capacidad de manifestar, iniciativa y dominio personal.','Manipulación, talento desperdiciado o acción sin intención.','Los cuatro elementos sobre la mesa representan todas las herramientas disponibles.'],
  ['La Sacerdotisa','02_High_Priestess.jpg','Luna / Agua','Intuición, misterio y conocimiento interior.','Secretos, desconexión intuitiva o exceso de reserva.','La luna y las columnas representan consciencia y subconsciente.'],
  ['La Emperatriz','03_Empress.jpg','Venus / Tierra','Abundancia, creatividad, cuidado y fertilidad.','Estancamiento, descuido personal o excesivo control.','Naturaleza fértil y corona de estrellas simbolizan creación.'],
  ['El Emperador','04_Emperor.jpg','Aries / Fuego','Orden, estructura, autoridad y protección.','Rigidez, dominio excesivo o falta de disciplina.','El trono de roca representa estabilidad y poder estructurado.'],
  ['El Hierofante','05_Hierophant.jpg','Tauro / Tierra','Tradición, aprendizaje y guía establecida.','Rebeldía, dogma o ruptura con reglas útiles.','Llaves y símbolos espirituales representan conocimiento compartido.'],
  ['Los Enamorados','06_Lovers.jpg','Géminis / Aire','Elección consciente, unión y alineación de valores.','Dificultad para decidir, conflicto o falta de armonía.','Las figuras simbolizan decisión moral y unión libre.'],
  ['El Carro','07_Chariot.jpg','Cáncer / Agua','Voluntad, avance decidido y triunfo personal.','Falta de dirección, desgaste o pérdida de control.','El auriga dirige fuerzas opuestas hacia un objetivo común.'],
  ['La Fuerza','08_Strength.jpg','Leo / Fuego','Coraje sereno, autocontrol y compasión.','Duda, autocrítica o falta de confianza interior.','Domar al león con suavidad representa fuerza interior.'],
  ['El Ermitaño','09_Hermit.jpg','Virgo / Tierra','Introspección, búsqueda de verdad y sabiduría.','Aislamiento, retirada excesiva o soledad.','La linterna ilumina el camino interior.'],
  ['La Rueda de la Fortuna','10_Wheel_of_Fortune.jpg','Júpiter / Fuego','Cambios favorables, ciclos y destino en movimiento.','Repetición de patrones, resistencia al cambio o mala suerte temporal.','La rueda representa ciclos, ascensos y finales inevitables.'],
  ['La Justicia','11_Justice.jpg','Libra / Aire','Equilibrio, verdad, responsabilidad y consecuencias.','Injusticia, evasión de responsabilidad o sesgo.','La espada y la balanza representan verdad y consecuencia.'],
  ['El Colgado','12_Hanged_Man.jpg','Neptuno / Agua','Nueva perspectiva, pausa consciente y entrega.','Estancamiento, demora o sacrificio improductivo.','El cuerpo suspendido invita a cambiar el punto de vista.'],
  ['La Muerte','13_Death.jpg','Escorpio / Agua','Transformación, cierre y comienzo renovado.','Resistencia al cambio, estancamiento o apego.','El esqueleto simboliza finales que permiten renacer.'],
  ['La Templanza','14_Temperance.jpg','Sagitario / Fuego','Armonía, paciencia, integración y equilibrio.','Desequilibrio, excesos o falta de moderación.','Dos cántaros representan mezcla y reconciliación.'],
  ['El Diablo','15_Devil.jpg','Capricornio / Tierra','Ataduras, deseos intensos y patrones inconscientes.','Liberación, comprensión del apego y recuperación del poder.','Las cadenas representan limitaciones que pueden reconocerse y soltar.'],
  ['La Torre','16_Tower.jpg','Marte / Fuego','Cambio súbito, revelación y derrumbe de estructuras falsas.','Evitar el cambio, crisis prolongada o resistencia.','El rayo derrumba una construcción inestable.'],
  ['La Estrella','17_Star.jpg','Acuario / Aire','Esperanza, renovación, inspiración y calma.','Desesperanza, desconexión o falta de confianza.','Las estrellas representan guía y sanación interior.'],
  ['La Luna','18_Moon.jpg','Piscis / Agua','Inconsciente, sueños, intuición y caminos ambiguos.','Confusión disminuyendo, engaño descubierto o claridad creciente.','La luna sobre agua y animales simboliza imágenes inconscientes.'],
  ['El Sol','19_Sun.jpg','Sol / Fuego','Alegría, éxito, vitalidad y claridad.','Optimismo temporalmente bloqueado o exceso de confianza.','El sol representa vida, conciencia y celebración.'],
  ['El Juicio','20_Judgement.jpg','Plutón / Fuego','Renacimiento, llamado interior y evaluación profunda.','Autocrítica, retraso o negativa a perdonar.','La llamada y las figuras elevadas simbolizan despertar.'],
  ['El Mundo','21_World.jpg','Saturno / Tierra','Cierre exitoso, integración y realización.','Meta incompleta, retraso o falta de cierre.','La figura rodeada de una corona representa integración completa.']
];

const MAJORS = MAJOR_NAMES.map((m, id) => ({
  id,
  name: m[0],
  number: String(id),
  suit: 'mayores',
  image: RW_BASE + m[1],
  keywords: [m[0], 'Aprendizaje', 'Simbolismo'],
  upright: m[3],
  reversed: m[4],
  symbolism: m[5],
  astrology: m[2].split(' / ')[0],
  element: m[2].includes('/') ? m[2].split(' / ')[1] : 'Varios'
}));

const SUITS = {
  bastos: ['Wands','Basto'],
  copas: ['Cups','Copa'],
  espadas: ['Swords','Espada'],
  oros: ['Pents','Oro']
};

const COURTS = ['As','Dos','Tres','Cuatro','Cinco','Seis','Siete','Ocho','Nueve','Diez','Paje','Caballero','Reina','Rey'];

const MINOR_KEYWORDS = {
  bastos: ['Inspiración','Acción','Coraje'], copas: ['Emoción','Intuición','Relación'], espadas: ['Pensamiento','Verdad','Decisión'], oros: ['Trabajo','Recursos','Estabilidad']
};

let nextId = MAJORS.length;
const MINORS = [];

for (const [suit, [filenameSuit, label]] of Object.entries(SUITS)) {
  for (let n = 1; n <= 14; n++) {
    const rank = COURTS[n - 1];
    const imageNumber = n.toString().padStart(2, '0');
    const isCourt = n >= 11;
    const upright = isCourt
      ? `La energía del ${rank.toLowerCase()} de ${label.toLower().concat('s')} representa una cualidad humana, una persona o una forma de actuar relacionada con ${MINOR_KEYWORDS[suit].join(', ').toLowerCase()}.`
      : `El ${rank} de ${label.toLower().concat('s')} apunta a ${MINOR_KEYWORDS[suit][n % 3].toLower().concat('s')}, crecimiento gradual y consciencia sobre una situación concreta.`;
    const reversed = `Invertido, ${rank} de ${label.toLower().concat('s')} invita a revisar bloqueos, excesos o falta de equilibrio en ${MINOR_KEYWORDS[suit].join(', ').toLowerCase()}.`;

    MINORS.push({
      id: nextId++,
      name: `${rank} de ${label.toLower().concat('s')}`,
      number: String(n),
      suit,
      image: RW_BASE + `${filenameSuit}${imageNumber}.jpg`,
      keywords: MINOR_KEYWORDS[suit],
      upright,
      reversed,
      symbolism: `Ilustración clásica Rider-Waite de ${rank} de ${label.toLower().concat('s')}, con escenas y símbolos propios de su palo.`,
      astrology: 'Correspondencia menor',
      element: suit === 'bastos' ? 'Fuego' : suit === 'copas' ? 'Agua' : suit === 'espadas' ? 'Aire' : 'Tierra'
    });
  }
}

const TAROT_DATA = [...MAJORS, ...MINORS];
