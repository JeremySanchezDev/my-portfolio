/* Reconoce las órdenes de la demostración con reglas sencillas. En la app esto lo decide un modelo de IA. */
export type Orden = "musica" | "parar" | "colores" | "luces" | "encender" | "saltar" | "hora" | "proyectos" | "desarrollo" | "certificados" | "contacto" | "jeremy" | "saludo";

const REGLAS: [Orden, RegExp][] = [
  ["parar", /\b(para|parar|deten|quita|calla|silencio|stop|quiet|shut)\b/],
  ["musica", /\b(musica|cancion|suena|reproduce|music|song|play)\b/],
  ["colores", /\b(color|colores|tema|fondo|pinta|colou?rs?|theme|background)\b/],
  ["luces", /\b(luz|luces|apaga|enciende|oscuro|noche|lights?|dark)\b/],
  ["saltar", /\b(fiesta|salta|saltar|baila|mueve|party|jump|dance|shake)\b/],
  ["hora", /\b(hora|time|clock|reloj)\b/],
  ["certificados", /\b(certificad\w*|certificacion\w*|certificat\w*|diplomas?)\b/],
  ["desarrollo", /\b(desarrollo|despues|next|upcoming)\b/],
  ["proyectos", /\b(proyectos?|trabajos|projects?|tiendas?|intranet|stores?)\b/],
  ["contacto", /\b(contact\w*|correo|escribir\w*|whatsapp|email|hire)\b/],
  ["jeremy", /\b(jeremy|quien|sobre el|who|about)\b/],
  ["saludo", /\b(hola|buenas|buenos|hi|hello|hey)\b/],
];

export function entender(texto: string): Orden | null {
  const limpio = texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  return REGLAS.find(([, r]) => r.test(limpio))?.[0] ?? null;
}
