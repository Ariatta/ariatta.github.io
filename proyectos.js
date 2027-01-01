/* Todo el contenido de la biblioteca. Para sumar un proyecto, copiá un bloque y cambiá sus datos.
   tipos: las categorías donde aparece · neon: el cartel de su portada, dibujado en neon.js */
window.TIPOS = { web: 'Páginas web', mod: 'Mods', plugin: 'Plugins', libreria: 'Librerías' };
window.PROYECTOS = [
  { id: 'morpher', tec: 'NeoForge, Fabric y Paper', nombre: 'Morpher', tipos: ['mod', 'plugin'], neon: 'morpher',
    corto: 'Convierte a los jugadores en modelos 3D',
    texto: 'Cambia la forma de los jugadores por modelos 3D que controla el servidor. Tienen animaciones, emotes con sonido, física en vivo y scripts en Lua.',
    ficha: [['Fecha', 'Diciembre de 2026'], ['Versión', '0.1.4'], ['Con', 'Elysis Creative'], ['Hecho en', 'Java 21 y Lua'], ['Funciona con', 'NeoForge 1.21.1, Fabric y Paper 1.21.11']],
    cifras: [['3', 'plataformas sobre un mismo núcleo en Java puro'], ['3', 'formatos de modelo: Blockbench, GeckoLib y CPM'], ['154', 'tests del núcleo: física, red, animaciones y scripts']],
    partes: [
      { titulo: 'Una cola se define con tres números', texto: 'Cada modelo trae un script en Lua que dice qué huesos tienen física. Mové los controles, o arrastrá la cola.', demo: 'cola', nota: 'Recreación para la web. En el juego, la física la calcula el núcleo del mod.' },
      { titulo: 'Qué puede hacer un modelo', lista: [['Emotes', 'Se eligen en una rueda, con sonidos y con otros modelos que aparecen en escena.'], ['Capas', 'Sombreros, sacos o colas que cada jugador prende y apaga.'], ['Voz', 'Con Plasmo Voice, la mandíbula se abre según el volumen de la voz.'], ['Vista por espectador', 'El servidor decide qué modelo ve cada persona.'], ['Paquetes firmados', 'Con la clave del estudio, el servidor solo carga modelos firmados con Ed25519.']] },
      { titulo: 'Un script que reacciona', lista: [['Responde a lo que pasa', 'La cola se pone más firme cuando el jugador corre, o las orejas se esconden cuando lo golpean.'], ['Se prueba antes de usarse', 'El servidor corre cada script en un entorno cerrado. Si falla, no lo guarda y dice en qué renglón está el error.']] }
    ] },
  { id: 'arivfx', tec: 'NeoForge y GLSL', nombre: 'Ari’s VFX', tipos: ['mod'], neon: 'vfx',
    corto: 'Efectos de dibujo animado en la GPU',
    texto: 'Un sistema de efectos visuales para Minecraft: humo, rayos, estelas, auras y fuegos artificiales. Corre en la placa de video y está pensado para PCs modestas.',
    ficha: [['Fecha', 'Noviembre y diciembre de 2026'], ['Versión', '0.1.0'], ['Con', 'Elysis Creative'], ['Hecho en', 'Java 21 y GLSL'], ['Funciona con', 'NeoForge, Minecraft 1.21.1']],
    partes: [
      { titulo: 'Humo con pocos colores y píxel grande', texto: 'El estilo sale de cortar la luz en bandas y agrandar el píxel. Probá con dos bandas y después con doce.', demo: 'humo', nota: 'Recreación para la web, más simple que los shaders del mod.' },
      { titulo: 'Qué hay adentro', lista: [['Viento', 'El humo usa una simulación de fluido en una grilla 3D: choca con las paredes y las criaturas lo empujan.'], ['Rayos y estelas', 'Los rayos se ramifican como tentáculos. Las estelas se pegan a cualquier criatura.'], ['Aura de ki', 'Llamas dibujadas desde la silueta del personaje, que las paredes tapan bien.'], ['Tiempo del juego', 'Si el juego se pausa o va más lento, los efectos también.']] },
      { titulo: 'Un editor dentro del juego', pasos: [['Abrir', 'Con F8 aparece el editor, con cámara libre.'], ['Poner', 'Los emisores se colocan en el mundo con el mouse.'], ['Ajustar', 'Colores y formas cambian en vivo, con deshacer y rehacer.'], ['Guardar', 'Los presets y las escenas quedan en archivos.']] }
    ] },
  { id: 'vtoom', tec: 'NeoForge y GLSL', nombre: 'VTOOM', tipos: ['mod'], neon: 'vtoom',
    corto: 'Granadas y shaders para una serie',
    texto: 'El mod de una serie de Elysis Studio, hecho en equipo. Mi parte fueron las granadas, la pared de fuego, el domo y sus shaders.',
    ficha: [['Fecha', 'Octubre de 2026'], ['Con', 'Elysis Creative, en equipo'], ['Hecho en', 'Java y GLSL'], ['Funciona con', 'NeoForge, Minecraft 1.21.1']],
    partes: [
      { titulo: 'Lo que hice', lista: [['10 granadas', 'Fuego, gas, electricidad, enjambre de abejas y seguimiento, entre otras. Cada una con su propio tiempo de espera.'], ['Pared de fuego', 'Un shader que levanta llamas de 300 bloques de alto alrededor del helipuerto.'], ['Anillo', 'Pinta el borde del helipuerto sobre cualquier bloque que cruce.'], ['Domo', 'Una cúpula que también muestra el cartel de cada muerte.'], ['Unión de dos mods', 'Junté mi código con el del equipo en un solo mod, sin romper los mundos ya armados.']] },
      { titulo: 'Lo que hizo el equipo', texto: 'Los drops con paracaídas, el radar, el helipuerto, las fases de la partida y el panel de control.' }
    ] },
  { id: 'hexalia', tec: 'Node.js', nombre: 'Los Juegos de Hexalia', tipos: ['web'], neon: 'hexalia',
    corto: 'Web para patrocinar eventos de un torneo',
    texto: 'El público elige un evento, como un rayo o un airdrop, y aporta para que pase en la partida de Minecraft. Cuando se junta lo que cuesta, el staff lo activa.',
    ficha: [['Fecha', 'Diciembre de 2026'], ['Con', 'Elysis Creative'], ['Hecho en', 'Node.js, sin framework ni base de datos'], ['Sitio', 'hexalia.elysiscreative.com', 'https://hexalia.elysiscreative.com']],
    cifras: [['3', 'medios de pago integrados: PayPal, Mercado Pago y Stripe'], ['24', 'idiomas, con detección automática del navegador'], ['57', 'tests sobre pagos, reembolsos y seguridad']],
    partes: [
      { fotos: [['img/hexalia-web.webp', 'Portada de la web de Los Juegos de Hexalia', 1500, 938]] },
      { fotos: [['img/hexalia-eventos.webp', 'Lista de eventos con el avance de cada uno', 1500, 1465], ['img/hexalia-movil.webp', 'La misma página en el teléfono', 780, 1600]], nota: 'Capturas con patrocinios de prueba.' },
      { titulo: 'Un pago puede avisar varias veces. Cuenta una sola.', texto: 'El mismo pago puede llegar cuando la persona vuelve a la web y también por webhook. Probá repetir los avisos: el total no se duplica.', demo: 'pagos' }
    ] },
  { id: 'overlay', tec: 'JavaScript', nombre: 'Overlay de Hexalia', tipos: ['web'], neon: 'overlay',
    corto: 'Avisos en vivo para el stream',
    texto: 'Una página transparente que se carga en OBS. Anuncia cada patrocinio en vivo, muestra cuánto falta para el próximo evento y cierra la transmisión con los créditos.',
    ficha: [['Fecha', 'Diciembre de 2026'], ['Con', 'Elysis Creative'], ['Hecho en', 'HTML, CSS y JavaScript'], ['Conexión', 'En vivo con el servidor de Hexalia']],
    partes: [
      { fotos: [['img/overlay-aviso.webp', 'Aviso de un patrocinio nuevo', 824, 272], ['img/overlay-credito.webp', 'Cartel con quién creó el overlay', 498, 148]], nota: 'Capturas con patrocinios de prueba.' },
      { fotos: [['img/overlay-barra.webp', 'Barra de avance del próximo evento', 1200, 148]] },
      { titulo: 'Qué muestra', lista: [['Aviso', 'Quién aportó, cuánto y para qué evento, con su animación.'], ['Barra', 'El último evento actualizado y lo que lleva juntado.'], ['Marcas', 'Quién lo creó, lo patrocina y lo organiza, por turnos.']] },
      { titulo: 'Créditos para el final', fotos: [['img/hexalia-creditos.webp', 'Pantalla de créditos con nombres de prueba', 1500, 844]], nota: 'Captura con nombres de prueba.' }
    ] },
  { id: 'proteus', tec: 'NeoForge 1.21.1', nombre: 'Proteus', tipos: ['mod'], neon: 'proteus',
    corto: 'Cosméticos que se cargan en el juego',
    texto: 'Un mod que lee modelos de Blockbench con el juego abierto, los dibuja sobre el jugador y los sincroniza con quienes están cerca.',
    ficha: [['Fecha', 'Agosto de 2026'], ['Versión', '0.9'], ['Hecho en', 'Java'], ['Funciona con', 'NeoForge, Minecraft 1.21.1']],
    partes: [
      { titulo: 'Del archivo al jugador', pasos: [['Leer', 'Un parser propio abre el .bbmodel y saca cubos, jerarquía, rotaciones y textura.'], ['Armar', 'Las piezas se convierten en un modelo que el juego puede dibujar.'], ['Enviar', 'La textura viaja en un paquete tipado de hasta 64 KB.'], ['Mostrar', 'Los jugadores que están cerca reciben el cambio.']] }
    ] },
  { id: 'caelum-protection', tec: 'Paper 1.21.11', nombre: 'Caelum Protection', tipos: ['plugin', 'libreria'], neon: 'zona',
    corto: 'Zonas protegidas, con API para otros plugins',
    texto: 'Define zonas del mundo y decide qué se puede hacer adentro. También es una librería: otros plugins la usan para saber si un jugador está en zona segura.',
    ficha: [['Fecha', 'Agosto de 2026'], ['Hecho en', 'Java 21 y Gradle'], ['Funciona con', 'Paper, Minecraft 1.21.11'], ['La usa', 'Caelum Combat Protection']],
    partes: [
      { titulo: 'Armá una zona', texto: 'Cada zona combina 9 permisos. Tocá los que quieras y mirá qué cambia para quien entra.', demo: 'permisos' },
      { titulo: 'Usarla desde otro plugin', texto: 'Otro plugin le pregunta si un jugador está dentro de la zona segura y decide qué hacer. Caelum Combat Protection la usa para que nadie se refugie ahí en plena pelea.' }
    ] },
  { id: 'caelum-combat', tec: 'Paper 1.21.11', nombre: 'Caelum Combat Protection', tipos: ['plugin'], neon: 'espada',
    corto: 'Nadie escapa de una pelea',
    texto: 'Marca a los jugadores que están peleando y les cierra las salidas fáciles: ni la zona segura ni desconectarse los salva.',
    ficha: [['Fecha', 'Agosto de 2026'], ['Hecho en', 'Java 21 y Gradle'], ['Funciona con', 'Paper, Minecraft 1.21.11'], ['Se apoya en', 'Caelum Protection']],
    partes: [
      { titulo: 'Qué pasa en combate', lista: [['Pegar o recibir', 'Los dos jugadores quedan en combate por 30 segundos, un tiempo que se configura.'], ['Entrar a la zona segura', 'El plugin empuja al jugador hacia afuera.'], ['Tirar una perla', 'Se cancela el salto y la perla vuelve al inventario.'], ['Desconectarse', 'El personaje muere y el servidor lo anuncia.']] }
    ] },
  { id: 'caelum-grace', tec: 'Paper 1.21.11', nombre: 'Caelum Grace Period', tipos: ['plugin'], neon: 'escudo',
    corto: 'Un respiro después de morir',
    texto: 'Cuando un jugador mata a otro, ninguno de los dos puede volver a atacar al otro por un rato. Así se evita que maten varias veces seguidas a la misma persona.',
    ficha: [['Fecha', 'Agosto de 2026'], ['Hecho en', 'Java 21 y Gradle'], ['Funciona con', 'Paper, Minecraft 1.21.11']],
    partes: [
      { titulo: 'Cómo funciona', pasos: [['Muerte', 'El plugin guarda quién mató a quién y a qué hora.'], ['Gracia', 'Durante 60 segundos se cancela el daño entre esos dos jugadores.'], ['Aviso', 'Si uno intenta pegar, ve en pantalla cuánto falta.']], nota: 'El tiempo y el mensaje se cambian en la configuración.' }
    ] },
  { id: 'arilogger', tec: 'Paper 1.20', nombre: 'AriLogger', tipos: ['plugin'], neon: 'registro',
    corto: 'Registro de lo que hacen los operadores',
    texto: 'Guarda qué comandos usan los operadores de un servidor, qué sacan del modo creativo y qué tiran al piso.',
    ficha: [['Fecha', 'Agosto de 2026'], ['Hecho en', 'Java y Gradle'], ['Funciona con', 'Paper, Minecraft 1.20']],
    partes: [
      { titulo: 'Qué queda registrado', lista: [['Comandos', 'Quién usó cada comando y a qué hora.'], ['Modo creativo', 'Qué ítems sacó del inventario creativo.'], ['Ítems tirados', 'Qué dejó en el piso para otros.']], nota: 'Cada tipo de acción va a su propio archivo.' },
      { titulo: 'Sin frenar el juego', lista: [['Otro hilo', 'La escritura a disco no pasa por el hilo principal del servidor.'], ['Archivo automático', 'Al apagar, los registros se guardan en un .zip con la fecha.']] }
    ] }
];
