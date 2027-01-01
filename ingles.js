/* Versión en inglés. A la izquierda, el texto tal como está en español; a la derecha, su traducción.
   Si a un texto le falta traducción, se muestra en español. */
window.IDIOMA = (() => {
  const EN = {
    /* Página */
    'Proyectos': 'Projects', 'Contacto': 'Contact', 'Principal': 'Main',
    'Ingeniero informático. Hago mods, plugins y efectos visuales para Minecraft, y sistemas web que manejan pagos.': 'Software engineer. I build mods, plugins and visual effects for Minecraft, and web systems that handle payments.',
    'Ver proyectos': 'See projects', 'Logo: una A con forma de bufanda, hecha de hilos de metal': 'Logo: a scarf-shaped letter A made of metal threads',
    'Tecnologías principales': 'Main technologies', 'Filtrar por tipo': 'Filter by type',
    'Todo': 'All', 'Páginas web': 'Websites', 'Librerías': 'Libraries',
    'Con qué trabajo': 'What I work with',
    'Plugins con la API de Paper y mods con NeoForge y Fabric: comandos con Brigadier, red, render, scripts en Lua y builds con Gradle.': 'Plugins with the Paper API and mods with NeoForge and Fabric: Brigadier commands, networking, rendering, Lua scripting and Gradle builds.',
    'Efectos en GLSL para Minecraft: humo con fluidos, fuego, domos y auras, pensados para PCs modestas.': 'GLSL effects for Minecraft: fluid-driven smoke, fire, domes and auras, designed for modest PCs.',
    'Lenguajes': 'Languages', 'Herramientas': 'Tools', 'Servidores web': 'Web servers',
    'Node.js sin framework, con actualizaciones en tiempo real y tests en su propio runner.': 'Node.js without a framework, with real-time updates and tests on its built-in runner.',
    'Pagos': 'Payments',
    'PayPal, Mercado Pago y Stripe: órdenes, webhooks con firma verificada, reembolsos parciales y varias monedas.': 'PayPal, Mercado Pago and Stripe: orders, webhooks with verified signatures, partial refunds and multiple currencies.',
    'Overlays transparentes para OBS, con barra de progreso, avisos animados y créditos.': 'Transparent overlays for OBS, with a progress bar, animated alerts and credits.',
    '¿Tenés un servidor, un evento o una idea?': 'Got a server, an event or an idea?',
    'Mirá lo que estoy haciendo y escribime por GitHub.': 'See what I’m working on and message me on GitHub.',
    'Volver al inicio': 'Back to top', 'Volver a proyectos': 'Back to projects', 'Siguiente proyecto': 'Next project',

    /* Datos de cada proyecto */
    'Fecha': 'Date', 'Versión': 'Version', 'Con': 'With', 'Hecho en': 'Built with', 'Funciona con': 'Runs on', 'Sitio': 'Website', 'Conexión': 'Connection', 'La usa': 'Used by', 'Se apoya en': 'Relies on',
    'Diciembre de 2026': 'December 2026', 'Noviembre y diciembre de 2026': 'November and December 2026', 'Octubre de 2026': 'October 2026', 'Agosto de 2026': 'August 2026',
    'NeoForge, Fabric y Paper': 'NeoForge, Fabric and Paper', 'NeoForge y GLSL': 'NeoForge and GLSL', 'Java 21 y Lua': 'Java 21 and Lua', 'Java 21 y GLSL': 'Java 21 and GLSL', 'Java y GLSL': 'Java and GLSL', 'Java 21 y Gradle': 'Java 21 and Gradle', 'Java y Gradle': 'Java and Gradle', 'HTML, CSS y JavaScript': 'HTML, CSS and JavaScript',
    'NeoForge 1.21.1, Fabric y Paper 1.21.11': 'NeoForge 1.21.1, Fabric and Paper 1.21.11', 'Elysis Creative, en equipo': 'Elysis Creative, as a team',

    /* Morpher */
    'Convierte a los jugadores en modelos 3D': 'Turns players into 3D models',
    'Cambia la forma de los jugadores por modelos 3D que controla el servidor. Tienen animaciones, emotes con sonido, física en vivo y scripts en Lua.': 'Replaces players with 3D models controlled by the server. They have animations, emotes with sound, live physics and Lua scripts.',
    'plataformas sobre un mismo núcleo en Java puro': 'platforms on one shared core in pure Java', 'formatos de modelo: Blockbench, GeckoLib y CPM': 'model formats: Blockbench, GeckoLib and CPM', 'tests del núcleo: física, red, animaciones y scripts': 'core tests: physics, networking, animations and scripts',
    'Una cola se define con tres números': 'Three numbers define a tail',
    'Cada modelo trae un script en Lua que dice qué huesos tienen física. Mové los controles, o arrastrá la cola.': 'Each model comes with a Lua script that says which bones have physics. Move the sliders, or drag the tail.',
    'Recreación para la web. En el juego, la física la calcula el núcleo del mod.': 'Recreated for the web. In the game, the mod’s core runs the physics.',
    'rigidez': 'stiffness', 'gravedad': 'gravity', 'arrastre': 'drag', 'Una cola que se mueve según los valores elegidos': 'A tail that moves according to the chosen values',
    'Qué puede hacer un modelo': 'What a model can do',
    'Se eligen en una rueda, con sonidos y con otros modelos que aparecen en escena.': 'Picked from a wheel, with sounds and other models that appear in the scene.',
    'Capas': 'Layers', 'Sombreros, sacos o colas que cada jugador prende y apaga.': 'Hats, jackets or tails that each player turns on and off.',
    'Voz': 'Voice', 'Con Plasmo Voice, la mandíbula se abre según el volumen de la voz.': 'With Plasmo Voice, the jaw opens with the volume of the player’s voice.',
    'Vista por espectador': 'Per-viewer models', 'El servidor decide qué modelo ve cada persona.': 'The server decides which model each person sees.',
    'Paquetes firmados': 'Signed packages', 'Con la clave del estudio, el servidor solo carga modelos firmados con Ed25519.': 'With the studio’s key, the server only loads models signed with Ed25519.',
    'Un script que reacciona': 'A script that reacts',
    'Responde a lo que pasa': 'It responds to the game', 'La cola se pone más firme cuando el jugador corre, o las orejas se esconden cuando lo golpean.': 'The tail stiffens when the player runs, or the ears hide when they get hit.',
    'Se prueba antes de usarse': 'It’s tested before use', 'El servidor corre cada script en un entorno cerrado. Si falla, no lo guarda y dice en qué renglón está el error.': 'The server runs each script in a sandbox. If it fails, the server rejects it and says which line has the error.',

    /* Ari's VFX */
    'Efectos de dibujo animado en la GPU': 'Cartoon effects on the GPU',
    'Un sistema de efectos visuales para Minecraft: humo, rayos, estelas, auras y fuegos artificiales. Corre en la placa de video y está pensado para PCs modestas.': 'A visual effects system for Minecraft: smoke, lightning, trails, auras and fireworks. It runs on the graphics card and is designed for modest PCs.',
    'Humo con pocos colores y píxel grande': 'Smoke with few colors and big pixels',
    'El estilo sale de cortar la luz en bandas y agrandar el píxel. Probá con dos bandas y después con doce.': 'The style comes from cutting light into bands and enlarging the pixels. Try two bands, then twelve.',
    'Recreación para la web, más simple que los shaders del mod.': 'Recreated for the web, simpler than the mod’s shaders.',
    'bandas': 'bands', 'viento': 'wind', 'Humo de dibujo animado que sube y cambia con los controles': 'Cartoon smoke that rises and changes with the sliders',
    'Qué hay adentro': 'What’s inside',
    'Viento': 'Wind', 'El humo usa una simulación de fluido en una grilla 3D: choca con las paredes y las criaturas lo empujan.': 'The smoke uses a fluid simulation on a 3D grid: it hits walls, and creatures push it around.',
    'Rayos y estelas': 'Lightning and trails', 'Los rayos se ramifican como tentáculos. Las estelas se pegan a cualquier criatura.': 'Lightning branches out like tentacles. Trails attach to any creature.',
    'Aura de ki': 'Ki aura', 'Llamas dibujadas desde la silueta del personaje, que las paredes tapan bien.': 'Flames drawn from the character’s silhouette, correctly hidden by walls.',
    'Tiempo del juego': 'Game time', 'Si el juego se pausa o va más lento, los efectos también.': 'If the game pauses or slows down, so do the effects.',
    'Un editor dentro del juego': 'An editor inside the game',
    'Abrir': 'Open', 'Con F8 aparece el editor, con cámara libre.': 'F8 brings up the editor, with a free camera.', 'Poner': 'Place', 'Los emisores se colocan en el mundo con el mouse.': 'Emitters are placed in the world with the mouse.',
    'Ajustar': 'Adjust', 'Colores y formas cambian en vivo, con deshacer y rehacer.': 'Colors and shapes change live, with undo and redo.', 'Guardar': 'Save', 'Los presets y las escenas quedan en archivos.': 'Presets and scenes are saved to files.',

    /* VTOOM */
    'Granadas y shaders para una serie': 'Grenades and shaders for a series',
    'El mod de una serie de Elysis Studio, hecho en equipo. Mi parte fueron las granadas, la pared de fuego, el domo y sus shaders.': 'The mod for an Elysis Studio series, built as a team. I made the grenades, the fire wall, the dome and their shaders.',
    'Lo que hice': 'What I did', '10 granadas': '10 grenades', 'Fuego, gas, electricidad, enjambre de abejas y seguimiento, entre otras. Cada una con su propio tiempo de espera.': 'Fire, gas, electricity, bee swarm and homing, among others. Each has its own cooldown.',
    'Pared de fuego': 'Fire wall', 'Un shader que levanta llamas de 300 bloques de alto alrededor del helipuerto.': 'A shader that raises flames 300 blocks high around the helipad.',
    'Anillo': 'Ring', 'Pinta el borde del helipuerto sobre cualquier bloque que cruce.': 'Paints the edge of the helipad onto any block it crosses.',
    'Domo': 'Dome', 'Una cúpula que también muestra el cartel de cada muerte.': 'A dome that also displays each death notice.',
    'Unión de dos mods': 'Merging two mods', 'Junté mi código con el del equipo en un solo mod, sin romper los mundos ya armados.': 'I combined my code and the team’s into one mod without breaking existing worlds.',
    'Lo que hizo el equipo': 'What the team did', 'Los drops con paracaídas, el radar, el helipuerto, las fases de la partida y el panel de control.': 'The parachute drops, the radar, the helipad, the match phases and the control panel.',

    /* Hexalia */
    'Web para patrocinar eventos de un torneo': 'A website for sponsoring tournament events',
    'El público elige un evento, como un rayo o un airdrop, y aporta para que pase en la partida de Minecraft. Cuando se junta lo que cuesta, el staff lo activa.': 'Viewers pick an event, such as a lightning strike or an airdrop, and chip in to make it happen in the Minecraft match. Once its cost is covered, the staff triggers it.',
    'Node.js, sin framework ni base de datos': 'Node.js, with no framework or database',
    'medios de pago integrados: PayPal, Mercado Pago y Stripe': 'payment methods built in: PayPal, Mercado Pago and Stripe', 'idiomas, con detección automática del navegador': 'languages, detected automatically from the browser', 'tests sobre pagos, reembolsos y seguridad': 'tests covering payments, refunds and security',
    'Portada de la web de Los Juegos de Hexalia': 'Home page of the Los Juegos de Hexalia website', 'Lista de eventos con el avance de cada uno': 'List of events with the progress of each one', 'La misma página en el teléfono': 'The same page on a phone', 'Capturas con patrocinios de prueba.': 'Screenshots in Spanish, with test sponsorships.',
    'Un pago puede avisar varias veces. Cuenta una sola.': 'A payment can report in several times. It counts once.',
    'El mismo pago puede llegar cuando la persona vuelve a la web y también por webhook. Probá repetir los avisos: el total no se duplica.': 'The same payment can arrive when the person returns to the site and also by webhook. Try repeating the notices: the total doesn’t double.',
    'La persona vuelve a la web': 'The person returns to the site', 'Llega el webhook': 'The webhook arrives', 'Reembolso parcial': 'Partial refund', 'Empezar de cero': 'Start over', 'Simulación con montos de ejemplo. No se cobra nada.': 'Simulation with sample amounts. Nothing is charged.', 'Juntado para un airdrop': 'Raised for an airdrop',
    ' % de 10 USD': '% of 10 USD', 'Reembolso': 'Refund', 'ya estaba registrado, no cambia nada': 'already recorded, nothing changes', 'pago nuevo, suma 6 USD': 'new payment, adds 6 USD', 'resta solo 2 USD': 'subtracts only 2 USD', 'Esperando el primer aviso': 'Waiting for the first notice',

    /* Overlay */
    'Overlay de Hexalia': 'Hexalia Overlay', 'Avisos en vivo para el stream': 'Live alerts for the stream',
    'Una página transparente que se carga en OBS. Anuncia cada patrocinio en vivo, muestra cuánto falta para el próximo evento y cierra la transmisión con los créditos.': 'A transparent page that loads in OBS. It announces each sponsorship live, shows how much is left until the next event and closes the stream with the credits.',
    'En vivo con el servidor de Hexalia': 'Live with the Hexalia server',
    'Aviso de un patrocinio nuevo': 'Alert for a new sponsorship', 'Cartel con quién creó el overlay': 'Card showing who created the overlay', 'Barra de avance del próximo evento': 'Progress bar for the next event',
    'Qué muestra': 'What it shows', 'Aviso': 'Alert', 'Quién aportó, cuánto y para qué evento, con su animación.': 'Who contributed, how much and for which event, with its own animation.', 'Barra': 'Bar', 'El último evento actualizado y lo que lleva juntado.': 'The most recently updated event and how much it has raised.', 'Marcas': 'Brands', 'Quién lo creó, lo patrocina y lo organiza, por turnos.': 'Who created, sponsors and organizes it, in rotation.',
    'Créditos para el final': 'Credits for the ending', 'Pantalla de créditos con nombres de prueba': 'Credits screen with test names', 'Captura con nombres de prueba.': 'Screenshot with test names.',

    /* Proteus */
    'Cosméticos que se cargan en el juego': 'Cosmetics that load in-game',
    'Un mod que lee modelos de Blockbench con el juego abierto, los dibuja sobre el jugador y los sincroniza con quienes están cerca.': 'A mod that reads Blockbench models while the game is running, draws them on the player and syncs them with people nearby.',
    'Del archivo al jugador': 'From file to player', 'Leer': 'Read', 'Un parser propio abre el .bbmodel y saca cubos, jerarquía, rotaciones y textura.': 'A custom parser opens the .bbmodel and extracts cubes, hierarchy, rotations and texture.', 'Armar': 'Build', 'Las piezas se convierten en un modelo que el juego puede dibujar.': 'The pieces become a model the game can draw.', 'Enviar': 'Send', 'La textura viaja en un paquete tipado de hasta 64 KB.': 'The texture travels in a typed packet of up to 64 KB.', 'Mostrar': 'Show', 'Los jugadores que están cerca reciben el cambio.': 'Nearby players receive the change.',

    /* Caelum */
    'Zonas protegidas, con API para otros plugins': 'Protected zones, with an API for other plugins',
    'Define zonas del mundo y decide qué se puede hacer adentro. También es una librería: otros plugins la usan para saber si un jugador está en zona segura.': 'Defines zones in the world and decides what can be done inside them. It’s also a library: other plugins use it to know whether a player is in a safe zone.',
    'Armá una zona': 'Build a zone', 'Cada zona combina 9 permisos. Tocá los que quieras y mirá qué cambia para quien entra.': 'Each zone combines 9 permissions. Tap the ones you want and see what changes for anyone who enters.',
    'No romper bloques': 'No breaking blocks', 'No poner bloques': 'No placing blocks', 'Sin daño': 'No damage', 'No interactuar': 'No interacting', 'No entrar': 'No entry', 'No teletransportarse': 'No teleporting', 'No montar': 'No mounting', 'Conservar inventario': 'Keep inventory', 'Operadores sin límites': 'Operators exempt',
    'En esta zona': 'In this zone', 'Nadie puede romper bloques': 'No one can break blocks', 'Nadie puede poner bloques': 'No one can place blocks', 'Nadie recibe daño': 'No one takes damage', 'Nadie puede interactuar con los bloques': 'No one can interact with blocks', 'Nadie puede entrar caminando': 'No one can walk in', 'Nadie puede teletransportarse': 'No one can teleport', 'Nadie puede subirse a monturas': 'No one can ride mounts', 'Quien muere conserva sus cosas': 'Players keep their items when they die', 'Los operadores no tienen límites': 'Operators have no restrictions', 'No hay restricciones': 'There are no restrictions',
    'Usarla desde otro plugin': 'Using it from another plugin', 'Otro plugin le pregunta si un jugador está dentro de la zona segura y decide qué hacer. Caelum Combat Protection la usa para que nadie se refugie ahí en plena pelea.': 'Another plugin asks it whether a player is inside the safe zone and decides what to do. Caelum Combat Protection uses it so no one can take refuge there mid-fight.',
    'Nadie escapa de una pelea': 'No one escapes a fight', 'Marca a los jugadores que están peleando y les cierra las salidas fáciles: ni la zona segura ni desconectarse los salva.': 'Tags players who are fighting and closes off the easy exits: neither the safe zone nor logging out will save them.',
    'Qué pasa en combate': 'What happens in combat', 'Pegar o recibir': 'Hitting or getting hit', 'Los dos jugadores quedan en combate por 30 segundos, un tiempo que se configura.': 'Both players are in combat for 30 seconds, a time you can configure.', 'Entrar a la zona segura': 'Entering the safe zone', 'El plugin empuja al jugador hacia afuera.': 'The plugin pushes the player back out.', 'Tirar una perla': 'Throwing a pearl', 'Se cancela el salto y la perla vuelve al inventario.': 'The teleport is canceled and the pearl returns to the inventory.', 'Desconectarse': 'Logging out', 'El personaje muere y el servidor lo anuncia.': 'The character dies and the server announces it.',
    'Un respiro después de morir': 'A breather after dying', 'Cuando un jugador mata a otro, ninguno de los dos puede volver a atacar al otro por un rato. Así se evita que maten varias veces seguidas a la misma persona.': 'When one player kills another, neither can attack the other for a while. This keeps the same person from being killed over and over.',
    'Cómo funciona': 'How it works', 'Muerte': 'Death', 'El plugin guarda quién mató a quién y a qué hora.': 'The plugin records who killed whom and when.', 'Gracia': 'Grace', 'Durante 60 segundos se cancela el daño entre esos dos jugadores.': 'For 60 seconds, damage between those two players is canceled.', 'Si uno intenta pegar, ve en pantalla cuánto falta.': 'If one of them tries to attack, the time left appears on screen.', 'El tiempo y el mensaje se cambian en la configuración.': 'The time and the message can be changed in the settings.',

    /* AriLogger */
    'Registro de lo que hacen los operadores': 'A log of what operators do', 'Guarda qué comandos usan los operadores de un servidor, qué sacan del modo creativo y qué tiran al piso.': 'Records which commands a server’s operators use, what they take from creative mode and what they drop on the ground.',
    'Qué queda registrado': 'What gets logged', 'Comandos': 'Commands', 'Quién usó cada comando y a qué hora.': 'Who used each command and when.', 'Modo creativo': 'Creative mode', 'Qué ítems sacó del inventario creativo.': 'Which items they took from the creative inventory.', 'Ítems tirados': 'Dropped items', 'Qué dejó en el piso para otros.': 'What they left on the ground.', 'Cada tipo de acción va a su propio archivo.': 'Each type of action goes to its own file.',
    'Sin frenar el juego': 'Without slowing the game', 'Otro hilo': 'Separate thread', 'La escritura a disco no pasa por el hilo principal del servidor.': 'Disk writes stay off the server’s main thread.', 'Archivo automático': 'Automatic archiving', 'Al apagar, los registros se guardan en un .zip con la fecha.': 'On shutdown, the logs are saved to a dated .zip.'
  };
  let guardado; try { guardado = localStorage.getItem('idioma'); } catch { /* sin almacenamiento, decide el navegador */ }
  let actual = guardado || (/^es/i.test(navigator.language || 'es') ? 'es' : 'en');
  const T = s => actual === 'en' ? EN[s] ?? s : s;
  /* Traduce lo que ya está dibujado; guarda el original para poder volver */
  const original = new WeakMap();
  const traducir = raiz => {
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const n = w.currentNode; if (!original.has(n)) original.set(n, n.data); const o = original.get(n), t = o.trim(); if (t) n.data = o.replace(t, () => T(t)); }
    raiz.querySelectorAll('[aria-label],[alt]').forEach(e => { if (!original.has(e)) original.set(e, ['aria-label', 'alt'].filter(a => e.hasAttribute(a)).map(a => [a, e.getAttribute(a)])); original.get(e).forEach(([a, v]) => e.setAttribute(a, T(v))); });
    document.documentElement.lang = actual;
  };
  const cambiar = () => { actual = actual === 'es' ? 'en' : 'es'; try { localStorage.setItem('idioma', actual); } catch { /* vale solo para esta visita */ } };
  return { T, traducir, cambiar, get actual() { return actual; } };
})();
