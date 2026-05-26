// ============================================================
// MATRIX RAIN
// ============================================================
(function(){
  const canvas = document.getElementById('matrix');
  const ctx = canvas.getContext('2d');
  let W, H, cols, drops;

  function init(){
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    cols = Math.floor(W / 16);
    drops = Array(cols).fill(1);
  }

  function draw(){
    ctx.fillStyle = 'rgba(0,0,0,0.05)';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#00ff41';
    ctx.font = '14px Share Tech Mono, monospace';
    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ01010101ABCDEFabcdef';
    drops.forEach((y, i) => {
      const ch = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(ch, i * 16, y * 16);
      if (y * 16 > H && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    });
  }

  init();
  window.addEventListener('resize', init);
  setInterval(draw, 50);
})();

// ============================================================
// BANCO COMPLETO — 280 preguntas UF1-UF7 + Extras
// ============================================================
const BANK = [

// ── UF1 (40) ─────────────────────────────────────────────────
{id:"UF1-001",uf:"UF1",q:"En un equipo te pasan un fichero landing.html con algo de CSS y un script para animaciones. No hay lógica de servidor. ¿Qué definición encaja mejor?",opts:["Un sitio web, porque contiene navegación entre varias páginas","Una página web: un archivo .html con HTML y opcionalmente CSS/JS","Una aplicación web SPA, porque JavaScript siempre implica SPA"],correct:1},
{id:"UF1-002",uf:"UF1",q:"Un cliente pide una web sin base de datos donde el servidor envía el HTML tal cual, sin procesar plantillas. ¿Cómo se clasifica?",opts:["Dinámica, porque la interactividad siempre implica servidor","SPA, porque no hay servidor","Estática, porque no se genera por lógica de servidor"],correct:2},
{id:"UF1-003",uf:"UF1",q:"Tienes plantillas en el servidor que al pedir una URL ejecutan código y generan HTML. ¿Qué tipo de página es?",opts:["Dinámica: el servidor ejecuta código y genera HTML antes de enviarlo","Estática: depende solo del contenido del archivo .html","SPA: siempre se descarga el cliente una vez"],correct:0},
{id:"UF1-004",uf:"UF1",q:"Tienes páginas alojadas en un servidor que muestran contenido informativo y navegan por enlaces. ¿Qué término es más adecuado?",opts:["Aplicación web, porque si hay formularios ya es una app","Sitio web: conjunto de páginas, normalmente informativo","Cliente SPA, porque la navegación es por enlaces"],correct:1},
{id:"UF1-005",uf:"UF1",q:"Una plataforma permite gestionar tareas (crear, editar, eliminar, filtrar). ¿Qué la diferencia de un sitio web?",opts:["Una aplicación web ofrece funcionalidades/tareas más allá de lo informativo","Un sitio web siempre tiene autenticación, una aplicación web no","Una aplicación web no usa HTML/CSS, solo JavaScript"],correct:0},
{id:"UF1-006",uf:"UF1",q:"En una app multipágina, al entrar a otra sección hay refresco completo y se vuelve a descargar HTML/CSS/JS. ¿Qué describe eso?",opts:["SPA: se descargan solo datos nuevos sin recargar","Aplicación multipágina: cada sección implica carga completa","Sitio estático: el servidor nunca procesa nada"],correct:1},
{id:"UF1-007",uf:"UF1",q:"En una SPA, la primera carga tarda más y luego moverte por secciones no recarga la página. ¿Qué lo explica?",opts:["La lógica de cliente se descarga una vez; luego solo se descargan datos","El servidor envía siempre HTML completo en cada navegación","Las SPAs no usan JavaScript, por eso no recargan"],correct:0},
{id:"UF1-008",uf:"UF1",q:"¿Qué parte implementa la lógica de negocio y el almacenamiento permanente en una app web compleja?",opts:["Front-end / lógica de cliente","Back-end / lógica de servidor","CSS, porque controla el diseño y la estructura"],correct:1},
{id:"UF1-009",uf:"UF1",q:"¿Cuál es una tarea típica de la lógica de cliente (front-end)?",opts:["Guardar datos permanentemente en una base de datos","Implementar reglas de negocio y procesos internos de servidor","Mostrar datos al usuario y obtener entradas mediante la interfaz web"],correct:2},
{id:"UF1-010",uf:"UF1",q:"¿Cuáles son las 3 tecnologías base del desarrollo en entorno cliente?",opts:["HTML, CSS y JavaScript","PHP, MySQL y JavaScript","Java, HTML y XML"],correct:0},
{id:"UF1-011",uf:"UF1",q:"El temario recalca que una app web suele ser relativamente independiente del SO. ¿Cuál matiz es correcto?",opts:["Es totalmente idéntica siempre en cualquier dispositivo","Puede usar APIs/dispositivos no disponibles en todos los entornos","No puede funcionar en móviles porque son otro sistema operativo"],correct:1},
{id:"UF1-012",uf:"UF1",q:"¿Qué problema de compatibilidad entre navegadores destaca el temario?",opts:["Los estándares no cambian nunca, todo funciona igual siempre","Los estándares evolucionan y lo nuevo puede no funcionar igual en todos","Solo Chrome soporta estándares web"],correct:1},
{id:"UF1-013",uf:"UF1",q:"¿Qué ventaja tienen las apps web respecto a instalaciones?",opts:["Necesitan instalación y permisos de administrador","No requieren instalación: la mayoría de dispositivos tienen navegador","Solo funcionan si se instalan como app nativa"],correct:1},
{id:"UF1-014",uf:"UF1",q:"'Las actualizaciones pasan a estar disponibles simplemente al recargar la página'. Esto se refiere a:",opts:["Actualizaciones transparentes para el usuario en aplicaciones web","Necesidad de reinstalar el navegador para actualizar","Que el servidor nunca cambia el código"],correct:0},
{id:"UF1-015",uf:"UF1",q:"Un compañero intenta ejecutar alert('hola') en NodeJS y falla. ¿Por qué?",opts:["NodeJS no incluye APIs del navegador como window/DOM","NodeJS no ejecuta JavaScript, solo TypeScript","alert solo falla si no usas CSS"],correct:0},
{id:"UF1-016",uf:"UF1",q:"¿Cuál es un ejemplo de API del navegador que NodeJS no trae por defecto?",opts:["window y funciones relacionadas con el DOM","El operador + y los tipos primitivos","JSON.stringify y JSON.parse"],correct:0},
{id:"UF1-017",uf:"UF1",q:"Al instalar NodeJS, ¿qué herramienta clave se instala para gestionar paquetes?",opts:["NPM (Node Package Manager)","Composer","pip"],correct:0},
{id:"UF1-018",uf:"UF1",q:"¿Cuál opción describe un paquete NPM local típico?",opts:["Suele ser un programa ejecutable global para el sistema","Suele ser una librería/dependencia del proyecto (no ejecutable)","Siempre es un driver del navegador"],correct:1},
{id:"UF1-019",uf:"UF1",q:"¿Qué tecla abre las herramientas de desarrollo en el navegador?",opts:["F12 (y en macOS Alt+Cmd+I)","Ctrl+S","Alt+F4"],correct:0},
{id:"UF1-020",uf:"UF1",q:"Una URL muestra una página completa (HTML/CSS/JS) y otra devuelve datos JSON. ¿Qué diferencia conceptual se compara?",opts:["Aplicación cliente (front-end) vs API de servidor (datos)","CSS dinámico vs CSS estático","REST vs SOAP en el navegador"],correct:0},
{id:"UF1-021",uf:"UF1",q:"¿Qué herramienta de control de versiones se usa con diferencia en desarrollo web?",opts:["git (a menudo con GitHub/GitLab/Bitbucket)","SVN únicamente, porque git ya no se usa","FTP, porque controla versiones automáticamente"],correct:0},
{id:"UF1-022",uf:"UF1",q:"¿Qué describe mejor TDD (desarrollo guiado por pruebas)?",opts:["Escribir primero el CSS, luego HTML y al final tests","Escribir tests antes que el código, luego implementar y refactorizar","No hacer tests y confiar en el usuario final"],correct:1},
{id:"UF1-023",uf:"UF1",q:"Integración continua (CI) se define como:",opts:["Control de versiones + pruebas para integrar cambios automáticamente","Solo CSS + HTML para publicar más rápido","Solo bases de datos + copias de seguridad"],correct:0},
{id:"UF1-024",uf:"UF1",q:"¿Qué diferencia hay entre integración continua y despliegue/entrega continua?",opts:["No hay diferencia, son sinónimos","Entrega/despliegue continuo añade publicar/desplegar si los tests van bien","Integración continua solo existe en Windows"],correct:1},
{id:"UF1-025",uf:"UF1",q:"¿Qué frase diferencia correctamente 'página web' de 'sitio web'?",opts:["Una página web es un conjunto de páginas alojadas en un servidor","Un sitio web es una sola página .html","Una página web es un archivo .html; un sitio web es un conjunto de páginas en un servidor"],correct:2},
{id:"UF1-026",uf:"UF1",q:"Un sitio web puede tener autenticación, pero normalmente…",opts:["Solo para acceder a contenido privado, no para funcionalidad tipo app compleja","Para ejecutar lógica de negocio completa en el navegador","Porque sin autenticación no se puede usar HTML"],correct:0},
{id:"UF1-027",uf:"UF1",q:"¿Qué par de términos asocia el temario con lógica de servidor y lógica de cliente?",opts:["Servidor = front-end; Cliente = back-end","Servidor = back-end; Cliente = front-end","Servidor = CSS; Cliente = HTML"],correct:1},
{id:"UF1-028",uf:"UF1",q:"'Una SPA siempre devuelve menos información que la API'. ¿Es correcto?",opts:["Es falso: el cliente puede mostrar más información al usuario que una respuesta JSON concreta","Es cierto: la API siempre devuelve todo y el cliente nada","Da igual porque HTML no puede mostrar datos"],correct:0},
{id:"UF1-029",uf:"UF1",q:"¿Qué recoge el concepto de 'universalidad' en apps web?",opts:["Solo funcionan en el SO en el que se desarrollan","Se distribuyen como instaladores .exe o .dmg","Son accesibles desde la mayoría de dispositivos porque casi todos tienen navegador"],correct:2},
{id:"UF1-030",uf:"UF1",q:"NodeJS no trae APIs del navegador, pero se puede…",opts:["Instalar librerías que emulen algunas funcionalidades","Activar un flag oculto para que aparezca window y DOM","Compilar HTML a NodeJS para tener alert()"],correct:0},
{id:"UF1-031",uf:"UF1",q:"Si un paquete NPM se instala a nivel de sistema/usuario, normalmente será…",opts:["Un ejecutable que puedes lanzar por línea de comandos","Una librería interna no ejecutable","Un archivo HTML para producción"],correct:0},
{id:"UF1-032",uf:"UF1",q:"¿Cuál par encaja con tecnologías de intercambio de datos?",opts:["JSON y XML","HTML y CSS","Git y GitHub Actions"],correct:0},
{id:"UF1-033",uf:"UF1",q:"Una página estática ¿puede tener interactividad?",opts:["Sí puede: puede tener JS aunque el servidor solo entregue el archivo","No puede: si hay JS ya es dinámica por servidor","Solo puede con PHP incrustado"],correct:0},
{id:"UF1-034",uf:"UF1",q:"¿Qué ejemplo se clasifica como aplicación web SPA?",opts:["Wikipedia","Gmail","Un portal de noticias multipágina"],correct:1},
{id:"UF1-035",uf:"UF1",q:"¿Qué ejemplo se describe como aplicación web multipágina?",opts:["GitHub (carga completa al cambiar sección)","Gmail","Una API que devuelve JSON"],correct:0},
{id:"UF1-036",uf:"UF1",q:"Wikipedia se describe como…",opts:["Aplicación web SPA generada estáticamente","Sitio web informativo generado dinámicamente (contenido en BD)","API de servidor en formato YAML"],correct:1},
{id:"UF1-037",uf:"UF1",q:"Cuando una app usa HTML/CSS/JS en el navegador para interfaz y manda/recibe datos con el servidor, estamos describiendo…",opts:["La lógica de cliente (front-end) comunicándose con la lógica de servidor","La lógica de servidor dibujando la interfaz con CSS","El compilador de TypeScript en el navegador sin servidor"],correct:0},
{id:"UF1-038",uf:"UF1",q:"¿Qué frase refleja mejor la relación entre estándares web y compatibilidad?",opts:["Como los estándares no se actualizan, no hay problemas","Los estándares se actualizan y lo nuevo puede tener soporte desigual","La compatibilidad depende solo del SO, no del navegador"],correct:1},
{id:"UF1-039",uf:"UF1",q:"'Una web con login siempre es una aplicación web'. ¿Es correcto?",opts:["Falso: un sitio web puede tener login para contenido privado sin ser una app compleja","Verdadero: la autenticación convierte cualquier web en app","Depende de si usa CSS"],correct:0},
{id:"UF1-040",uf:"UF1",q:"¿Qué herramientas de CI menciona el temario?",opts:["GitHub Actions o Travis CI","Photoshop o Illustrator","Excel o PowerPoint"],correct:0},

// ── UF2 (40) ─────────────────────────────────────────────────
{id:"UF2-001",uf:"UF2",q:"¿Hace falta type='script' en la etiqueta <script> para JavaScript?",opts:["No es necesario indicar type para JS normal","Siempre es obligatorio o el navegador no ejecuta nada","Solo si se pone type='node'"],correct:0},
{id:"UF2-002",uf:"UF2",q:"¿Cómo se carga desde HTML un fichero externo JS?",opts:["Con <js src='main.js'>","Con <script src='RUTA.js'></script>","Con <link rel='script' href='main.js'>"],correct:1},
{id:"UF2-003",uf:"UF2",q:"¿Qué caracteres pueden aparecer en nombres de variables?",opts:["Solo letras; números y símbolos están prohibidos","Letras, dígitos, $ y _ (no puede empezar por dígito)","Cualquier símbolo incluyendo - y espacios si va entre comillas"],correct:1},
{id:"UF2-004",uf:"UF2",q:"¿Qué diferencia hay entre var y let?",opts:["var tiene ámbito de función; let tiene ámbito de bloque (recomendado)","var tiene ámbito de bloque; let tiene ámbito global siempre","var y let son idénticos"],correct:0},
{id:"UF2-005",uf:"UF2",q:"¿Qué diferencia principal marca const?",opts:["Mismo ámbito que let, pero su valor no puede reasignarse","Solo existe dentro de funciones, nunca en bloques","Permite reasignar pero impide leer el valor"],correct:0},
{id:"UF2-006",uf:"UF2",q:"¿Qué recomienda el temario sobre bucles?",opts:["Usar var siempre en bucles para que sea más rápido","Usar let siempre que vayas a usar una variable en un bucle","Usar const como variable iteradora y reasignarla"],correct:1},
{id:"UF2-007",uf:"UF2",q:"¿Qué significa lexical scope (ámbito léxico)?",opts:["Busca primero en variables locales, luego sube hasta global/módulo","Busca primero en Internet (CDN) y luego en el archivo local","Busca solo en el objeto global, ignorando lo local"],correct:0},
{id:"UF2-008",uf:"UF2",q:"¿Qué pasa si asignas a una variable no declarada (sin let/const/var)?",opts:["JavaScript crea una variable en el objeto global, con consecuencias inesperadas","No ocurre nada, se declara como let automáticamente","Se convierte en una constante inmutable"],correct:0},
{id:"UF2-009",uf:"UF2",q:"¿Qué hace 'use strict' respecto a variables no declaradas?",opts:["Asigna 0 por defecto a variables no declaradas","Lanza un error al asignar a variable no declarada","Activa jQuery automáticamente"],correct:1},
{id:"UF2-010",uf:"UF2",q:"¿Qué devuelve '1' + 2?",opts:["3 porque convierte ambos a number","Error de tipos porque JS es tipado estático","'12' porque concatena si uno es string"],correct:2},
{id:"UF2-011",uf:"UF2",q:"¿Qué ocurre con 6 - '2' o '4' / '2'?",opts:["Los operadores - y / convierten a número (resultado: 4 y 2)","Se concatenan como strings igual que +","Siempre dan NaN porque hay strings"],correct:0},
{id:"UF2-012",uf:"UF2",q:"¿Cuál lista de tipos primitivos es correcta?",opts:["number, bigint, string, boolean, null, undefined, symbol","array, function, class, promise, module","html, css, js, json, xml"],correct:0},
{id:"UF2-013",uf:"UF2",q:"¿Qué categoría incluye arrays y funciones en JS?",opts:["object (incluye objetos, arrays y funciones)","string (todo en JS es string)","boolean (porque true/false lo controla todo)"],correct:0},
{id:"UF2-014",uf:"UF2",q:"Si prompt devuelve un string y haces edad + 10, ¿qué peligro hay?",opts:["Se concatenará ('40' + 10 => '4010') en vez de sumar","Se convierte automáticamente a bigint","Siempre lanza excepción al sumar string con número"],correct:0},
{id:"UF2-015",uf:"UF2",q:"¿Cuál conversión especial es correcta en JS?",opts:["null → 0; undefined → NaN; true/false → 1/0","undefined → 0; null → NaN; true → 2","Nunca hay conversiones implícitas en JavaScript"],correct:0},
{id:"UF2-016",uf:"UF2",q:"¿Qué métodos convierten strings a número?",opts:["parseInt / parseFloat / Number(...)","toUpperCase / trim / split","JSON.stringify / JSON.parse"],correct:0},
{id:"UF2-017",uf:"UF2",q:"En setTimeout(function(){...}), ¿qué suele pasar con this?",opts:["this apunta al objeto del método siempre","this puede perderse y apuntar al global (o undefined en strict)","this se convierte en el número de milisegundos"],correct:1},
{id:"UF2-018",uf:"UF2",q:"¿Cómo puedes forzar el contexto correcto en un callback?",opts:["Con bind (enlace explícito) para que this sea el objeto deseado","Con export e import","Con JSON.parse"],correct:0},
{id:"UF2-019",uf:"UF2",q:"¿Qué alternativa más intuitiva hay para el problema de this en callbacks?",opts:["Usar función flecha en el callback para heredar this del ámbito exterior","Usar var en vez de let","Poner el callback en un fichero CSS"],correct:0},
{id:"UF2-020",uf:"UF2",q:"Si no aplica new/explícito/implícito, ¿qué es this?",opts:["El objeto global o undefined en modo estricto","Si usas new, this siempre es global","Si usas enlace implícito, this es siempre null"],correct:0},
{id:"UF2-021",uf:"UF2",q:"En JavaScript no existen clases clásicas como en Java. ¿Qué hay realmente?",opts:["Solo objetos enlazados mediante prototipos (herencia prototípica)","Solo existen interfaces, no objetos","Solo existen structs inmutables"],correct:0},
{id:"UF2-022",uf:"UF2",q:"La sintaxis class en JS sirve para…",opts:["Crear herencia clásica real igual que Java","Facilitar a gente de OO clásico, aunque sigue siendo prototipos por debajo","Evitar que existan objetos en JS"],correct:1},
{id:"UF2-023",uf:"UF2",q:"Si sobrescribes el constructor en una subclase, debes…",opts:["Llamar a super(...) para invocar el constructor de la clase base","Eliminar extends y poner var","Poner use strict dos veces"],correct:0},
{id:"UF2-024",uf:"UF2",q:"JSON se define como un formato…",opts:["Binario y comprimido para imágenes","Basado en texto para representar objetos, muy usado cliente-servidor","Exclusivo de CSS para estilos"],correct:1},
{id:"UF2-025",uf:"UF2",q:"¿Qué hace JSON.stringify?",opts:["Convierte string JSON a objeto JavaScript","Convierte un objeto JavaScript a cadena JSON","Convierte un número a boolean"],correct:1},
{id:"UF2-026",uf:"UF2",q:"¿Qué hace JSON.parse?",opts:["Convierte una cadena JSON a objeto JavaScript","Convierte un objeto a cadena JSON","Elimina propiedades undefined del objeto global"],correct:0},
{id:"UF2-027",uf:"UF2",q:"¿Para qué sirve import en módulos ES6?",opts:["Importar funcionalidad desde otros módulos (solo lo exportado)","Cambiar estilos CSS del documento","Crear variables globales automáticamente"],correct:0},
{id:"UF2-028",uf:"UF2",q:"¿Para qué sirve export en módulos ES6?",opts:["Marcar qué objetos del módulo serán accesibles desde fuera","Ejecutar el módulo en modo estricto automáticamente","Convertir HTML a JSON"],correct:0},
{id:"UF2-029",uf:"UF2",q:"¿Qué sintaxis importa todo lo exportado como namespace?",opts:["import all from './modulo.js'","import * as miLibreria from './miLibreria.js'","require('modulo')"],correct:1},
{id:"UF2-030",uf:"UF2",q:"Para usar import en HTML, el script debe tener…",opts:["type='module'","async='false'","lang='es6'"],correct:0},
{id:"UF2-031",uf:"UF2",q:"¿Qué consecuencia práctica tienen los módulos ES6 siendo recientes?",opts:["Todavía hay muchas librerías con sistemas no estándar (CommonJS, etc.)","Ya no se puede usar JavaScript en navegador","JSON deja de funcionar"],correct:0},
{id:"UF2-032",uf:"UF2",q:"¿Qué ejemplo refleja bien el problema del tipado dinámico?",opts:["Sumar con + un string y un number provoca concatenación inesperada","Usar for con let hace que el navegador se cuelgue siempre","JSON.parse convierte números a CSS"],correct:0},
{id:"UF2-033",uf:"UF2",q:"a += 5 equivale a…",opts:["a = 5","a = a + 5","a == a + 5"],correct:1},
{id:"UF2-034",uf:"UF2",q:"NaN se define como…",opts:["Un valor numérico que significa 'not a number'","Una cadena vacía","Un booleano especial que representa null"],correct:0},
{id:"UF2-035",uf:"UF2",q:"¿Qué es el tipo symbol?",opts:["Tipo para crear identificadores únicos e inmutables, usados como claves","Tipo para guardar HTML dentro de CSS","Tipo para promesas asíncronas"],correct:0},
{id:"UF2-036",uf:"UF2",q:"Si edad viene de prompt (string) y quieres sumar 10, ¿qué haces?",opts:["Hacer edad + 10 siempre porque JS lo arregla","Convertir a número primero con Number(edad) o parseInt","Convertir a booleano para que true=1"],correct:1},
{id:"UF2-037",uf:"UF2",q:"En modo estricto y sin reglas anteriores, this puede ser…",opts:["window siempre","Un número aleatorio","undefined"],correct:2},
{id:"UF2-038",uf:"UF2",q:"¿Qué implica que JS pueda correr en navegador y en NodeJS?",opts:["JavaScript solo existe en navegador","JS puede correr en ambos, pero las APIs disponibles cambian según el entorno","NodeJS es un navegador sin interfaz"],correct:1},
{id:"UF2-039",uf:"UF2",q:"Si una variable está declarada con let dentro de { }, su ámbito es…",opts:["De bloque: solo dentro de ese bloque","De función: visible en toda la función","Global: visible en todo el programa"],correct:0},
{id:"UF2-040",uf:"UF2",q:"Las palabras reservadas (function, let, for, if…)…",opts:["Se pueden usar como nombre de variable en mayúsculas","No pueden usarse como nombre de variable","Solo se pueden usar en NodeJS, no en navegador"],correct:1},

// ── UF3 (40) ─────────────────────────────────────────────────
{id:"UF3-001",uf:"UF3",q:"¿Qué representa el DOM en una página web?",opts:["Una copia en texto plano del archivo HTML","Una representación en forma de árbol de los nodos del documento","Un objeto exclusivo de JavaScript sin relación con HTML"],correct:1},
{id:"UF3-002",uf:"UF3",q:"¿Cuándo se crea el DOM de una página?",opts:["Cuando se carga completamente el CSS","Cuando el navegador parsea el HTML","Solo cuando JavaScript lo solicita"],correct:1},
{id:"UF3-003",uf:"UF3",q:"¿Qué método devuelve el PRIMER elemento que coincide con un selector CSS?",opts:["getElementsByClassName","querySelector","querySelectorAll"],correct:1},
{id:"UF3-004",uf:"UF3",q:"¿Qué devuelve querySelectorAll()?",opts:["Un array real de elementos","Un NodeList con todos los elementos que coinciden","Un único elemento DOM"],correct:1},
{id:"UF3-005",uf:"UF3",q:"¿Cuál es la diferencia clave entre NodeList y Array?",opts:["NodeList no puede recorrerse","NodeList no tiene todos los métodos de Array","Array solo existe en NodeJS"],correct:1},
{id:"UF3-006",uf:"UF3",q:"¿Qué propiedad permite acceder al contenido textual de un nodo?",opts:["innerHTML","textContent","value"],correct:1},
{id:"UF3-007",uf:"UF3",q:"¿Qué diferencia principal hay entre innerHTML y textContent?",opts:["innerHTML permite insertar HTML; textContent solo texto plano","textContent ejecuta scripts; innerHTML no","No hay diferencia práctica"],correct:0},
{id:"UF3-008",uf:"UF3",q:"¿Qué evento se dispara cuando un usuario envía un formulario?",opts:["click","submit","change"],correct:1},
{id:"UF3-009",uf:"UF3",q:"¿Para qué se usa event.preventDefault() en formularios?",opts:["Para evitar que el navegador recargue la página","Para borrar los campos del formulario","Para enviar los datos automáticamente"],correct:0},
{id:"UF3-010",uf:"UF3",q:"¿Qué atributo HTML se usa para validar un patrón con expresiones regulares?",opts:["required","pattern","type"],correct:1},
{id:"UF3-011",uf:"UF3",q:"¿Qué tipo de input HTML oculta los caracteres introducidos?",opts:["text","password","hidden"],correct:1},
{id:"UF3-012",uf:"UF3",q:"¿Qué evento se dispara cuando cambia el valor de un input?",opts:["submit","change","keydown"],correct:1},
{id:"UF3-013",uf:"UF3",q:"¿Qué método añade un listener de eventos correctamente?",opts:["addEventListener","onClick","listenEvent"],correct:0},
{id:"UF3-014",uf:"UF3",q:"¿Qué significa que un evento burbujee (event bubbling)?",opts:["Que se ejecuta solo en el elemento padre","Que se propaga desde el elemento hijo hacia arriba","Que se ejecuta antes de cargar el DOM"],correct:1},
{id:"UF3-015",uf:"UF3",q:"¿Cómo se puede detener la propagación de un evento?",opts:["event.preventDefault()","event.stopPropagation()","return false siempre"],correct:1},
{id:"UF3-016",uf:"UF3",q:"¿Qué API del navegador permite almacenar datos sin fecha de caducidad?",opts:["sessionStorage","localStorage","cookies"],correct:1},
{id:"UF3-017",uf:"UF3",q:"¿Qué diferencia principal hay entre localStorage y sessionStorage?",opts:["localStorage se borra al cerrar el navegador","sessionStorage dura solo mientras la pestaña esté abierta","sessionStorage guarda más datos"],correct:1},
{id:"UF3-018",uf:"UF3",q:"¿Qué tipo de datos almacenan localStorage y sessionStorage?",opts:["Cualquier tipo de objeto","Solo strings","Solo números"],correct:1},
{id:"UF3-019",uf:"UF3",q:"Si quieres guardar un objeto en localStorage, ¿qué debes hacer?",opts:["Guardarlo directamente","Convertirlo a JSON con stringify","Usar sessionStorage obligatoriamente"],correct:1},
{id:"UF3-020",uf:"UF3",q:"¿Qué método recupera datos de localStorage?",opts:["get","getItem","readItem"],correct:1},
{id:"UF3-021",uf:"UF3",q:"¿Qué devuelve document.getElementById() si no existe el elemento?",opts:["undefined","Un único elemento o null","Un array"],correct:1},
{id:"UF3-022",uf:"UF3",q:"¿Qué método crea un nuevo elemento HTML desde JavaScript?",opts:["createNode","createElement","appendChild"],correct:1},
{id:"UF3-023",uf:"UF3",q:"¿Qué hace appendChild()?",opts:["Reemplaza un nodo existente","Añade un nodo como hijo al final","Clona un nodo"],correct:1},
{id:"UF3-024",uf:"UF3",q:"¿Qué propiedad se usa para acceder al valor de un input?",opts:["textContent","innerHTML","value"],correct:2},
{id:"UF3-025",uf:"UF3",q:"¿Qué evento se usa para detectar pulsaciones de teclado?",opts:["keydown","submit","focus"],correct:0},
{id:"UF3-026",uf:"UF3",q:"¿Qué significa que un formulario tenga validación HTML?",opts:["Que JavaScript no puede validarlo","Que el navegador valida antes de enviar","Que se envía automáticamente"],correct:1},
{id:"UF3-027",uf:"UF3",q:"¿Qué atributo obliga a rellenar un campo?",opts:["pattern","required","checked"],correct:1},
{id:"UF3-028",uf:"UF3",q:"¿Qué ventaja tiene validar también con JavaScript?",opts:["Es más rápido que HTML","Permite validaciones más complejas","Evita usar expresiones regulares"],correct:1},
{id:"UF3-029",uf:"UF3",q:"¿Qué método elimina un elemento del DOM?",opts:["remove()","delete()","clear()"],correct:0},
{id:"UF3-030",uf:"UF3",q:"¿Qué ocurre si accedes a un elemento que no existe en el DOM?",opts:["JavaScript lanza excepción automáticamente","Se devuelve null","Se crea el elemento"],correct:1},
{id:"UF3-031",uf:"UF3",q:"¿Qué evento indica que el DOM está completamente cargado (sin esperar imágenes)?",opts:["load","DOMContentLoaded","ready"],correct:1},
{id:"UF3-032",uf:"UF3",q:"¿Qué diferencia hay entre load y DOMContentLoaded?",opts:["load se dispara antes","DOMContentLoaded no espera a imágenes y recursos externos","No hay diferencia"],correct:1},
{id:"UF3-033",uf:"UF3",q:"¿Qué método comprueba si un input es válido según HTML?",opts:["isValid()","checkValidity()","validate()"],correct:1},
{id:"UF3-034",uf:"UF3",q:"¿Qué ocurre si checkValidity() devuelve false?",opts:["El formulario se envía igual","Hay algún campo inválido","El navegador se bloquea"],correct:1},
{id:"UF3-035",uf:"UF3",q:"¿Qué API permite acceder al historial del navegador?",opts:["window.history","document.history","navigator.history"],correct:0},
{id:"UF3-036",uf:"UF3",q:"¿Qué método modifica una clase CSS desde JS?",opts:["style.add","classList.add","css.add"],correct:1},
{id:"UF3-037",uf:"UF3",q:"¿Qué hace classList.toggle()?",opts:["Elimina siempre la clase","Añade o elimina la clase según exista","Clona la clase"],correct:1},
{id:"UF3-038",uf:"UF3",q:"¿Qué API da información del navegador y sistema?",opts:["window.system","navigator","document.info"],correct:1},
{id:"UF3-039",uf:"UF3",q:"¿Qué método selecciona elementos por nombre de etiqueta?",opts:["getElementsByTagName","getElementByName","queryByTag"],correct:0},
{id:"UF3-040",uf:"UF3",q:"¿Qué ocurre si modificas el DOM desde JavaScript?",opts:["Se actualiza automáticamente la página mostrada","Hay que recargar la página","Solo afecta al servidor"],correct:0},

// ── UF4 (40) ─────────────────────────────────────────────────
{id:"UF4-001",uf:"UF4",q:"¿Qué problema resuelve la programación asíncrona?",opts:["Que JavaScript sea multiproceso","Evitar bloquear la ejecución mientras se espera una tarea","Eliminar el uso de callbacks"],correct:1},
{id:"UF4-002",uf:"UF4",q:"JavaScript es un lenguaje…",opts:["Multihilo por defecto","Monohilo con modelo asíncrono","Solo síncrono"],correct:1},
{id:"UF4-003",uf:"UF4",q:"¿Qué ejemplo es típicamente asíncrono?",opts:["Un bucle for","Una petición HTTP","Una suma de números"],correct:1},
{id:"UF4-004",uf:"UF4",q:"¿Qué mecanismo fue el primero en usarse para asincronía en JS?",opts:["Promesas","Callbacks","async/await"],correct:1},
{id:"UF4-005",uf:"UF4",q:"¿Qué problema generan muchos callbacks anidados?",opts:["Callback hell","Deadlock","Race condition"],correct:0},
{id:"UF4-006",uf:"UF4",q:"¿Qué objeto introducen las promesas?",opts:["Promise","AsyncObject","Task"],correct:0},
{id:"UF4-007",uf:"UF4",q:"¿Qué estados puede tener una promesa?",opts:["waiting, running, finished","pending, fulfilled, rejected","start, success, error"],correct:1},
{id:"UF4-008",uf:"UF4",q:"¿Qué método se ejecuta cuando una promesa se resuelve correctamente?",opts:["catch","then","finally"],correct:1},
{id:"UF4-009",uf:"UF4",q:"¿Qué método captura errores en promesas?",opts:["error","catch","fail"],correct:1},
{id:"UF4-010",uf:"UF4",q:"¿Qué ventaja principal aportan las promesas frente a callbacks?",opts:["Son más rápidas","Mejoran la legibilidad y el encadenamiento","Eliminan la asincronía"],correct:1},
{id:"UF4-011",uf:"UF4",q:"¿Qué palabra clave permite escribir código asíncrono con sintaxis síncrona?",opts:["await","yield","defer"],correct:0},
{id:"UF4-012",uf:"UF4",q:"¿Dónde puede usarse await?",opts:["En cualquier función","Solo dentro de funciones async","Solo en el scope global"],correct:1},
{id:"UF4-013",uf:"UF4",q:"¿Qué devuelve siempre una función async?",opts:["El valor directamente","Una promesa","Un callback"],correct:1},
{id:"UF4-014",uf:"UF4",q:"¿Qué ocurre si una promesa rechaza dentro de async/await?",opts:["Se ignora","Lanza una excepción que puede capturarse con try/catch","Bloquea el programa"],correct:1},
{id:"UF4-015",uf:"UF4",q:"¿Qué API moderna se usa para peticiones HTTP?",opts:["XMLHttpRequest","fetch","axios global"],correct:1},
{id:"UF4-016",uf:"UF4",q:"¿Qué devuelve fetch()?",opts:["Los datos directamente","Una promesa","Un objeto JSON"],correct:1},
{id:"UF4-017",uf:"UF4",q:"¿Cómo se obtiene el JSON de una respuesta fetch?",opts:["response.data","response.json()","JSON.parse(response)"],correct:1},
{id:"UF4-018",uf:"UF4",q:"¿Qué ocurre si una promesa se rechaza y no se captura?",opts:["Nada","Error no controlado (unhandled rejection)","Se convierte en fulfilled"],correct:1},
{id:"UF4-019",uf:"UF4",q:"¿Qué método se ejecuta siempre, haya error o no?",opts:["then","catch","finally"],correct:2},
{id:"UF4-020",uf:"UF4",q:"¿Qué problema soluciona async/await respecto a promesas?",opts:["Evita usar JSON","Hace el código más legible y secuencial","Elimina errores"],correct:1},
{id:"UF4-021",uf:"UF4",q:"¿Qué hace Promise.all()?",opts:["Resuelve la primera promesa que termine","Espera a que todas se resuelvan o una falle","Ejecuta promesas en orden"],correct:1},
{id:"UF4-022",uf:"UF4",q:"¿Qué ocurre si una promesa falla dentro de Promise.all()?",opts:["Las demás se ignoran y se rechaza todo","Se resuelven igualmente","Se convierte en null"],correct:0},
{id:"UF4-023",uf:"UF4",q:"¿Qué hace Promise.race()?",opts:["Espera a todas","Devuelve la primera que se resuelva o rechace","Ejecuta en serie"],correct:1},
{id:"UF4-024",uf:"UF4",q:"¿Qué método crea una promesa resuelta?",opts:["Promise.resolve()","Promise.done()","Promise.finish()"],correct:0},
{id:"UF4-025",uf:"UF4",q:"¿Qué método crea una promesa rechazada?",opts:["Promise.reject()","Promise.error()","Promise.fail()"],correct:0},
{id:"UF4-026",uf:"UF4",q:"¿Qué estructura captura errores en async/await?",opts:["if/else","try/catch","switch"],correct:1},
{id:"UF4-027",uf:"UF4",q:"¿Qué temporizador ejecuta una función UNA sola vez?",opts:["setInterval","setTimeout","requestAnimationFrame"],correct:1},
{id:"UF4-028",uf:"UF4",q:"¿Qué temporizador ejecuta una función repetidamente?",opts:["setTimeout","setInterval","clearInterval"],correct:1},
{id:"UF4-029",uf:"UF4",q:"¿Cómo se detiene un setInterval?",opts:["stopInterval","clearInterval","removeInterval"],correct:1},
{id:"UF4-030",uf:"UF4",q:"¿Qué función cancela un setTimeout?",opts:["clearTimeout","stopTimeout","cancelTimeout"],correct:0},
{id:"UF4-031",uf:"UF4",q:"¿Qué es el event loop?",opts:["Un bucle infinito que bloquea JS","El mecanismo que gestiona tareas asíncronas en JS monohilo","Un hilo adicional"],correct:1},
{id:"UF4-032",uf:"UF4",q:"¿Dónde se colocan las tareas asíncronas pendientes?",opts:["Call Stack","Task Queue / Microtask Queue","Heap"],correct:1},
{id:"UF4-033",uf:"UF4",q:"¿Qué tiene prioridad: microtareas o macrotareas?",opts:["Macrotareas","Microtareas","Da igual, el orden es aleatorio"],correct:1},
{id:"UF4-034",uf:"UF4",q:"¿Qué ejemplo genera microtareas?",opts:["setTimeout","then de una promesa","setInterval"],correct:1},
{id:"UF4-035",uf:"UF4",q:"¿Qué ejemplo genera macrotareas?",opts:["Promise.then","async/await","setTimeout"],correct:2},
{id:"UF4-036",uf:"UF4",q:"¿Por qué JS puede ser asíncrono siendo monohilo?",opts:["Porque crea hilos ocultos","Por el event loop y las colas de tareas","Porque el navegador ejecuta JS dos veces"],correct:1},
{id:"UF4-037",uf:"UF4",q:"¿Qué ocurre si el call stack está ocupado?",opts:["Las tareas asíncronas esperan en la cola","Se ejecutan igual en paralelo","Se eliminan de la cola"],correct:0},
{id:"UF4-038",uf:"UF4",q:"¿Qué API se usa para animaciones sincronizadas con el repintado?",opts:["setInterval","requestAnimationFrame","setTimeout"],correct:1},
{id:"UF4-039",uf:"UF4",q:"¿Qué problema aparece si no controlas bien la asincronía?",opts:["Condiciones de carrera (race conditions)","Errores de sintaxis","Errores de CSS"],correct:0},
{id:"UF4-040",uf:"UF4",q:"¿Cuál es la forma recomendada hoy para manejar asincronía?",opts:["Callbacks anidados","Promesas con async/await","setTimeout siempre"],correct:1},

// ── UF5 (40) ─────────────────────────────────────────────────
{id:"UF5-001",uf:"UF5",q:"En proyectos grandes el temario recomienda herramientas de build porque…",opts:["Los navegadores no permiten usar <script> en proyectos grandes","Hay muchas dependencias y necesitas instalación/gestión/compilación automatizada","CDN solo funciona en redes privadas"],correct:1},
{id:"UF5-002",uf:"UF5",q:"¿Qué problema clásico tiene cargar librerías antiguas con <script> en global?",opts:["Las librerías nunca se cargan en producción","El orden de carga puede romper dependencias y genera variables globales inesperadas","<script> bloquea el CSS para siempre"],correct:1},
{id:"UF5-003",uf:"UF5",q:"¿Qué herramienta se define como el gestor de paquetes de NodeJS?",opts:["NPM","Webpack","Angular"],correct:0},
{id:"UF5-004",uf:"UF5",q:"Yarn es…",opts:["Un empaquetador como Webpack","Un framework para SPAs","Un gestor de paquetes alternativo a NPM"],correct:2},
{id:"UF5-005",uf:"UF5",q:"Bower se menciona como…",opts:["Gestor front-end antiguo hoy abandonado","Un compilador de TypeScript obligatorio","La alternativa moderna a Webpack"],correct:0},
{id:"UF5-006",uf:"UF5",q:"¿Qué hace npx?",opts:["Crea un servidor web en el navegador","Ejecuta herramientas NodeJS sin instalarlas globalmente si no hace falta","Convierte CSS en JavaScript"],correct:1},
{id:"UF5-007",uf:"UF5",q:"¿Qué categoría agrupa herramientas como Webpack/Browserify/RequireJS?",opts:["Empaquetado","Control de versiones","Testing unitario"],correct:0},
{id:"UF5-008",uf:"UF5",q:"¿Qué función principal cumple Webpack?",opts:["Detectar dependencias y generar una app compatible (HTML/JS/CSS) para navegador","Sustituir al navegador por NodeJS en producción","Hacer únicamente minificación de imágenes"],correct:0},
{id:"UF5-009",uf:"UF5",q:"Webpack permite trabajar con tecnologías no compatibles directamente con el navegador como…",opts:["TypeScript o CSS dinámico (SASS/LESS)","HTML y CSS estándar","Solo JSON"],correct:0},
{id:"UF5-010",uf:"UF5",q:"¿Qué se instala en un proyecto básico Webpack como dependencia de desarrollo?",opts:["webpack y webpack-cli con --save-dev","react y react-dom con --save-prod","vue-router con -g"],correct:0},
{id:"UF5-011",uf:"UF5",q:"En la estructura por defecto del proyecto Webpack, el JS principal se coloca en…",opts:["src/index.js","public/app.js","scripts/main.ts"],correct:0},
{id:"UF5-012",uf:"UF5",q:"¿Qué es un framework JS?",opts:["Una librería pequeña para una función concreta","Un conjunto de herramientas/estructura para construir aplicaciones (normalmente SPA)","Un servidor de bases de datos para navegador"],correct:1},
{id:"UF5-013",uf:"UF5",q:"Angular se presenta como…",opts:["Un framework de Google con TypeScript como lenguaje principal","Una librería de estilos","Un empaquetador equivalente a NPM"],correct:0},
{id:"UF5-014",uf:"UF5",q:"¿Para qué sirve Angular CLI?",opts:["Para crear proyectos, servir, construir y automatizar tareas del proyecto Angular","Para escribir CSS en tiempo real","Para reemplazar al navegador"],correct:0},
{id:"UF5-015",uf:"UF5",q:"En Angular, ¿qué pieza central se usa para construir la interfaz?",opts:["Módulos de base de datos","Componentes (component-based)","Etiquetas <script> con CDN"],correct:1},
{id:"UF5-016",uf:"UF5",q:"Las plantillas y directivas en Angular se usan para…",opts:["Definir la vista y aplicar lógica declarativa (condicionales, bucles, bindings) en HTML","Escribir solo CSS sin HTML","Convertir JSON en XML automáticamente"],correct:0},
{id:"UF5-017",uf:"UF5",q:"¿Qué significa data binding?",opts:["Copiar ficheros al servidor con FTP","Vincular datos del componente con la plantilla para que la UI se actualice","Encriptar variables antes de mostrarlas"],correct:1},
{id:"UF5-018",uf:"UF5",q:"¿Para qué sirve el enrutamiento en un framework SPA?",opts:["Cambiar de secciones sin recargar la página completa","Borrar cookies del navegador","Minificar HTML al construir"],correct:0},
{id:"UF5-019",uf:"UF5",q:"Las peticiones HTTP en Angular/React suelen usarse para…",opts:["Acceder a APIs para obtener/enviar datos","Modificar el DOM sin JS","Ejecutar SQL en el cliente"],correct:0},
{id:"UF5-020",uf:"UF5",q:"React se presenta como…",opts:["Un framework/librería basada en componentes (Meta) para construir UI","Un empaquetador como Webpack","Un sistema de autenticación"],correct:0},
{id:"UF5-021",uf:"UF5",q:"¿Qué es JSX?",opts:["Una sintaxis que mezcla JS y una notación similar a HTML para describir UI","Un tipo de CSS dinámico de React","Un formato de intercambio de datos como JSON"],correct:0},
{id:"UF5-022",uf:"UF5",q:"En React, el estado (state) se usa para…",opts:["Guardar datos que cambian y hacen que el componente se re-renderice","Definir rutas del servidor","Instalar dependencias con NPM"],correct:0},
{id:"UF5-023",uf:"UF5",q:"¿Para qué sirve el renderizado condicional en React?",opts:["Mostrar u ocultar partes de la UI según condiciones","Cambiar el navegador del usuario","Convertir promesas en callbacks"],correct:0},
{id:"UF5-024",uf:"UF5",q:"Listas en React normalmente implican…",opts:["Generar elementos a partir de arrays y usar una key estable","Usar siempre innerHTML por rendimiento","Solo se pueden hacer con for(;;) y sin arrays"],correct:0},
{id:"UF5-025",uf:"UF5",q:"Formularios en React suelen manejarse…",opts:["Con estado y eventos para controlar inputs","Solo con atributos HTML sin JS","Con SQL incrustado en JSX"],correct:0},
{id:"UF5-026",uf:"UF5",q:"¿Qué diferencia hay entre framework y librería?",opts:["Un framework estructura el proyecto y aporta muchas piezas; una librería es más concreta","No hay diferencia; son la misma cosa","Una librería solo funciona en servidor, un framework solo en cliente"],correct:0},
{id:"UF5-027",uf:"UF5",q:"¿Qué describe mejor Grunt/Gulp?",opts:["Automatizan tareas repetitivas (minificar, test, empaquetar)","Sirven para escribir HTML más rápido","Sustituyen a Git"],correct:0},
{id:"UF5-028",uf:"UF5",q:"Gulp se diferencia de Grunt principalmente porque…",opts:["Gulp usa código JS; Grunt usa ficheros de configuración","Grunt es más moderno que Webpack","Gulp solo funciona con Angular"],correct:0},
{id:"UF5-029",uf:"UF5",q:"¿Por qué Webpack desplazó a Bower/Grunt/Gulp en muchos casos?",opts:["Porque integra empaquetado y automatización en un flujo más completo","Porque elimina la necesidad de JavaScript","Porque solo sirve para CSS"],correct:0},
{id:"UF5-030",uf:"UF5",q:"Cuando Webpack detecta dependencias, se refiere a…",opts:["Que analiza imports/requires y construye el bundle con lo necesario","Que descarga imágenes por su cuenta siempre","Que ejecuta el servidor de BD"],correct:0},
{id:"UF5-031",uf:"UF5",q:"¿Qué fichero define dependencias y scripts en un proyecto NodeJS/Webpack?",opts:["package.json","index.html","README.md"],correct:0},
{id:"UF5-032",uf:"UF5",q:"¿Qué significa instalar una dependencia con --save-dev?",opts:["Solo necesaria para desarrollo/compilación, no para runtime final","Se instala en el navegador del usuario final","Se convierte en CSS automáticamente"],correct:0},
{id:"UF5-033",uf:"UF5",q:"¿Por qué no se estudia Webpack en profundidad en el temario?",opts:["Porque es muy simple","Porque es complejo y normalmente lo configuran herramientas del framework","Porque ya no se usa en la industria"],correct:1},
{id:"UF5-034",uf:"UF5",q:"TypeScript en el temario de frameworks se introduce para…",opts:["Explicar por qué Angular lo usa como base y cómo añade tipado","Sustituir a HTML","Evitar usar módulos"],correct:0},
{id:"UF5-035",uf:"UF5",q:"Comunicación entre componentes (Angular/React) se refiere a…",opts:["Pasar datos/props y emitir eventos/callbacks según arquitectura","Conectar componentes con cables físicos","Compartir el mismo id en HTML"],correct:0},
{id:"UF5-036",uf:"UF5",q:"Angular/React/Vue se usan principalmente para…",opts:["Aplicaciones tipo SPA en entorno cliente","Drivers del sistema operativo","Bases de datos embebidas"],correct:0},
{id:"UF5-037",uf:"UF5",q:"¿Qué es un servidor de desarrollo en el flujo de frameworks?",opts:["Un servidor local para probar la app sin construir manualmente cada vez","Un servidor que reemplaza a GitHub","Un servicio que solo sirve imágenes"],correct:0},
{id:"UF5-038",uf:"UF5",q:"El proceso de empaquetado genera…",opts:["Archivos estándar listos para producción (HTML/JS/CSS)","Solo documentación en PDF","Solo bases de datos"],correct:0},
{id:"UF5-039",uf:"UF5",q:"¿Por qué usar módulos ES6 en vez de globales?",opts:["Evitar colisiones de nombres y depender del orden de <script>","Hacer el CSS más rápido","Eliminar la necesidad de HTML"],correct:0},
{id:"UF5-040",uf:"UF5",q:"Un proyecto Webpack es un proyecto…",opts:["NodeJS (usa npm/package.json)","Exclusivo del navegador sin Node","De base de datos"],correct:0},

// ── UF6 (40) ─────────────────────────────────────────────────
{id:"UF6-001",uf:"UF6",q:"Vue se define como…",opts:["Un framework JavaScript para crear aplicaciones SPA en entorno cliente","Un lenguaje de marcado como HTML","Un gestor de paquetes como NPM"],correct:0},
{id:"UF6-002",uf:"UF6",q:"Una ventaja de Vue frente a Angular es que…",opts:["Vue obliga a usar TypeScript siempre","Vue permite usar HTML/CSS/JS sin imponer TypeScript","Vue no usa componentes"],correct:1},
{id:"UF6-003",uf:"UF6",q:"La versión de referencia del temario es…",opts:["Vue 1","Vue 2","Vue 3"],correct:2},
{id:"UF6-004",uf:"UF6",q:"Para usar Vue como librería en un HTML simple, se carga con…",opts:["<script src='https://unpkg.com/vue@3'></script>","<link rel='vue' href='vue.css'>","import Vue from 'vue' sin type='module'"],correct:0},
{id:"UF6-005",uf:"UF6",q:"¿Qué hace createApp(...) en Vue?",opts:["Crea la aplicación Vue a partir de un objeto de opciones","Crea automáticamente rutas y servidor","Compila CSS en tiempo real"],correct:0},
{id:"UF6-006",uf:"UF6",q:"¿Qué hace app.mount('#app')?",opts:["Convierte #app en contenedor raíz donde se aplica la plantilla/reactividad","Descarga Vue desde NPM","Crea un Service Worker"],correct:0},
{id:"UF6-007",uf:"UF6",q:"La interpolación {{ }} en Vue sirve para…",opts:["Ejecutar bucles completos dentro del HTML","Insertar valores/expresiones en modo texto en la plantilla","Insertar HTML sin escapado por defecto"],correct:1},
{id:"UF6-008",uf:"UF6",q:"La interpolación {{ }}…",opts:["Solo funciona en texto; para HTML se usan directivas (v-html)","Siempre interpreta HTML y scripts","Solo funciona con números"],correct:0},
{id:"UF6-009",uf:"UF6",q:"¿Qué es una directiva en Vue?",opts:["Un atributo especial interpretado por Vue (v-...)","Un tipo de variable global","Un fichero de configuración de Webpack"],correct:0},
{id:"UF6-010",uf:"UF6",q:"¿Qué hace v-bind:atributo o su atajo :atributo?",opts:["Enlaza un atributo HTML a una expresión/estado de la app","Elimina el atributo del DOM siempre","Convierte el atributo en CSS"],correct:0},
{id:"UF6-011",uf:"UF6",q:"Si olvidas poner : en un atributo enlazado (ej. required='requerido'), ¿qué pasa?",opts:["Vue lo arregla automáticamente","Se interpreta como texto literal, no como expresión JS","Se convierte en un error de compilación siempre"],correct:1},
{id:"UF6-012",uf:"UF6",q:"Las expresiones en plantillas Vue…",opts:["Pueden ser multilínea y con bucles for","Solo pueden ser de una línea; sin asignaciones ni estructuras complejas","Deben ser siempre JSON válido"],correct:1},
{id:"UF6-013",uf:"UF6",q:"La reactividad en Vue significa que…",opts:["Cambios en el estado actualizan automáticamente las partes afectadas de la vista","El HTML se actualiza solo si recargas la página","Vue no permite cambios en variables"],correct:0},
{id:"UF6-014",uf:"UF6",q:"Las variables de estado se definen en Vue dentro de…",opts:["data() que devuelve un objeto","style() que devuelve CSS","mount() que devuelve HTML"],correct:0},
{id:"UF6-015",uf:"UF6",q:"¿Por qué es importante inicializar todas las variables de estado en Vue?",opts:["Si no, Vue no puede rastrear bien su reactividad","Si no, no se puede usar HTML","Si no, el navegador bloquea el DOM"],correct:0},
{id:"UF6-016",uf:"UF6",q:"¿Qué describe mejor Options API en Vue?",opts:["Define la lógica como un objeto de opciones (data, methods, computed…)","Define la lógica solo como funciones importadas","Obliga a usar TypeScript"],correct:0},
{id:"UF6-017",uf:"UF6",q:"¿Qué describe mejor Composition API en Vue?",opts:["Define la lógica como funciones importadas (setup, ref, computed…)","Solo sirve para CSS","Es exclusiva de Vue 1"],correct:0},
{id:"UF6-018",uf:"UF6",q:"¿Qué directiva muestra HTML desde una variable?",opts:["v-html","v-text","v-json"],correct:0},
{id:"UF6-019",uf:"UF6",q:"¿Qué significa usar componentes de un solo archivo (.vue)?",opts:["Plantilla, estilos y lógica viven juntos en un archivo y requieren compilación","Que no se puede usar CSS","Que no se puede reutilizar nada"],correct:0},
{id:"UF6-020",uf:"UF6",q:"Encapsulación en componentes Vue implica que…",opts:["Estilos/código del componente no afectan al resto (aislamiento)","Todos los componentes comparten el mismo CSS global siempre","Los componentes solo funcionan en NodeJS"],correct:0},
{id:"UF6-021",uf:"UF6",q:"¿Qué se usa en Vue para enlazar datos de un input con el estado?",opts:["v-model","v-bind:class","v-html"],correct:0},
{id:"UF6-022",uf:"UF6",q:"Renderizado condicional en Vue se representa con…",opts:["v-if / v-else","v-for","v-key"],correct:0},
{id:"UF6-023",uf:"UF6",q:"Renderizado de listas en Vue se representa con…",opts:["v-for","v-if","v-html"],correct:0},
{id:"UF6-024",uf:"UF6",q:"Manejo de eventos en Vue normalmente se hace con…",opts:["v-on:evento o su atajo @evento","v-style","v-route"],correct:0},
{id:"UF6-025",uf:"UF6",q:"¿Para qué se usan las propiedades computed?",opts:["Para valores derivados del estado que se recalculan cuando cambia la dependencia","Para ejecutar peticiones HTTP automáticamente","Para crear componentes sin plantilla"],correct:0},
{id:"UF6-026",uf:"UF6",q:"¿Qué ventaja tiene computed frente a calcular en plantilla?",opts:["Evita recomputaciones innecesarias y mantiene la lógica organizada","Hace que Vue deje de ser reactivo","Convierte el estado en localStorage"],correct:0},
{id:"UF6-027",uf:"UF6",q:"En componentes Vue, props se usan para…",opts:["Pasar datos desde el padre al hijo","Pasar eventos del hijo al padre automáticamente","Guardar cookies del navegador"],correct:0},
{id:"UF6-028",uf:"UF6",q:"Eventos personalizados en componentes Vue se usan para…",opts:["Comunicar del hijo al padre mediante emisión de eventos","Cambiar la versión de Vue","Encriptar props"],correct:0},
{id:"UF6-029",uf:"UF6",q:"Slots en Vue sirven para…",opts:["Insertar contenido desde el padre dentro del componente (contenido proyectado)","Crear rutas automáticamente","Sustituir v-model"],correct:0},
{id:"UF6-030",uf:"UF6",q:"Transiciones en Vue se usan para…",opts:["Animar cambios de aparición/desaparición o cambios de estado en la UI","Convertir JSON a XML","Compilar TypeScript en el navegador"],correct:0},
{id:"UF6-031",uf:"UF6",q:"Para gestión de rutas en una SPA con Vue se usa…",opts:["vue-router","vue-fetch","vue-dom"],correct:0},
{id:"UF6-032",uf:"UF6",q:"Gestión de estado en una SPA se refiere a…",opts:["Centralizar/organizar datos compartidos entre componentes","Cambiar el estado del servidor web","Guardar solo CSS en memoria"],correct:0},
{id:"UF6-033",uf:"UF6",q:"Peticiones HTTP en Vue se usan para…",opts:["Trabajar con APIs de servidor (obtener/enviar datos)","Modificar el DOM sin JS","Evitar usar componentes"],correct:0},
{id:"UF6-034",uf:"UF6",q:"SSR (Server-Side Rendering) significa…",opts:["Renderizar la app del lado del servidor para enviar HTML inicial","Guardar el estado solo en sessionStorage","Ejecutar Vue únicamente en NodeJS sin navegador"],correct:0},
{id:"UF6-035",uf:"UF6",q:"¿Qué motivación tiene SSR en una SPA?",opts:["Mejorar primer render/SEO en algunos escenarios","Eliminar CSS completamente","Evitar usar rutas"],correct:0},
{id:"UF6-036",uf:"UF6",q:"PWA (Progressive Web App) se relaciona con…",opts:["Apps web con características tipo app nativa (offline, instalación, etc.)","Un formato de base de datos de Vue","Un nuevo tipo de HTML"],correct:0},
{id:"UF6-037",uf:"UF6",q:"Nuxt se introduce como…",opts:["Un framework/ecosistema sobre Vue (SSR, estructura, etc.)","Un sustituto de NPM","Una API del navegador"],correct:0},
{id:"UF6-038",uf:"UF6",q:"Vue y TypeScript…",opts:["Vue lo impone por defecto","Vue no lo impone; es opcional","Solo lo permite en Vue 1"],correct:1},
{id:"UF6-039",uf:"UF6",q:"Enlazar clases/estilos dinámicamente en Vue se hace con…",opts:["v-bind:class y v-bind:style (o sus atajos)","v-else","v-slot"],correct:0},
{id:"UF6-040",uf:"UF6",q:"'La plantilla constituye la vista' en Vue significa que…",opts:["La plantilla es el HTML sobre el que se monta la app y representa la UI","La plantilla reemplaza al servidor","La plantilla es solo CSS"],correct:0},

// ── UF7 (40) ─────────────────────────────────────────────────
{id:"UF7-001",uf:"UF7",q:"HTTP es un protocolo sin estado. ¿Qué implica para autenticación?",opts:["El servidor recuerda siempre al usuario sin necesidad de nada extra","En cada petición hay que aportar credenciales o un mecanismo equivalente","No se puede autenticar en aplicaciones web"],correct:1},
{id:"UF7-002",uf:"UF7",q:"¿Qué es la autenticación básica (Basic Auth)?",opts:["Enviar usuario/contraseña en cada petición HTTP al recurso protegido","Guardar usuario/contraseña en localStorage y nunca enviarla","Autenticarse solo una vez y no volver a enviar nada"],correct:0},
{id:"UF7-003",uf:"UF7",q:"El servidor indica autenticación básica mediante la cabecera…",opts:["www-authenticate: Basic","content-type: Basic","authorization: Server"],correct:0},
{id:"UF7-004",uf:"UF7",q:"Cuando el navegador recibe www-authenticate: Basic, normalmente…",opts:["Muestra un diálogo estándar para pedir credenciales","Redirige a /login automáticamente","Bloquea la página y cierra el navegador"],correct:0},
{id:"UF7-005",uf:"UF7",q:"En Basic Auth, el navegador suele…",opts:["No guardar nada y pedir credenciales en cada recurso","Almacenar credenciales en caché y reenviarlas automáticamente al mismo dominio","Convertir la contraseña en JSON y guardarla permanentemente"],correct:1},
{id:"UF7-006",uf:"UF7",q:"Si haces fetch a un dominio donde el navegador ya pidió Basic Auth…",opts:["Se incluirán automáticamente los datos de autenticación cacheados","fetch jamás puede enviar credenciales","Solo se puede autenticar con OAuth"],correct:0},
{id:"UF7-007",uf:"UF7",q:"Para enviar Basic Auth manualmente con fetch, ¿qué cabecera se usa?",opts:["Authentication: Basic ...","Authorization: Basic ...","Token: Basic ..."],correct:1},
{id:"UF7-008",uf:"UF7",q:"En Authorization: Basic ... hay que tener cuidado con…",opts:["El espacio después de la palabra 'Basic'","Poner 'BASIC' en mayúsculas obligatoriamente","Que no se puede usar en HTTPS"],correct:0},
{id:"UF7-009",uf:"UF7",q:"¿Qué hace btoa() en el ejemplo de Basic Auth?",opts:["Convierte a Base64 para formar la credencial Basic","Encripta con AES automáticamente","Valida el usuario contra el servidor"],correct:0},
{id:"UF7-010",uf:"UF7",q:"Una forma alternativa de Basic Auth en URL es…",opts:["https://usuario:password@dominio.com/recurso","https://dominio.com/recurso?user=...&pass=...","https://dominio.com/recurso#usuario:password"],correct:0},
{id:"UF7-011",uf:"UF7",q:"Ventaja principal de la autenticación básica…",opts:["Simplicidad de uso/implementación","Cierre de sesión estándar garantizado","No requiere HTTPS nunca"],correct:0},
{id:"UF7-012",uf:"UF7",q:"Un inconveniente de Basic Auth sobre 'cierre de sesión' es…",opts:["Siempre hay logout estándar con botón integrado del navegador","No hay mecanismo estándar de cierre de sesión","El logout borra automáticamente cookies del sistema"],correct:1},
{id:"UF7-013",uf:"UF7",q:"Sobre seguridad en Basic Auth…",opts:["Las credenciales se envían en claro, por lo que debe usarse solo con HTTPS","Las credenciales viajan cifradas aunque sea HTTP","Solo es insegura si se usa JSON"],correct:0},
{id:"UF7-014",uf:"UF7",q:"Otro inconveniente de Basic Auth es…",opts:["No permite usar JavaScript en el cliente","No incorpora integración con servicios de terceros (Google/Facebook)","No funciona con APIs nunca"],correct:1},
{id:"UF7-015",uf:"UF7",q:"En Basic Auth, un problema de modelo es que…",opts:["El usuario debe compartir su contraseña con la aplicación","La contraseña nunca se envía a ningún sitio","Solo se permite si hay cookies"],correct:0},
{id:"UF7-016",uf:"UF7",q:"Muchas APIs permiten sustituir contraseña por…",opts:["Tokens de acceso","Cookies de sesión del navegador","Variables globales en window"],correct:0},
{id:"UF7-017",uf:"UF7",q:"Una ventaja de tokens de acceso frente a contraseña es…",opts:["No pueden anularse nunca","Pueden anularse y definir permisos (scopes) para limitar acceso","Siempre permiten acceso total a todos los servicios"],correct:1},
{id:"UF7-018",uf:"UF7",q:"El temario pone como ejemplo de tokens con permisos…",opts:["La API de GitHub (token de solo lectura)","El protocolo FTP","El DOM del navegador"],correct:0},
{id:"UF7-019",uf:"UF7",q:"La autenticación basada en sesiones se asocia a…",opts:["Aplicaciones web convencionales generadas por servidor (páginas dinámicas)","Apps sin servidor (solo HTML estático) siempre","Exclusivamente SPAs que consumen APIs de terceros"],correct:0},
{id:"UF7-020",uf:"UF7",q:"Si tienes un cliente SPA que accede a una API, normalmente necesitas…",opts:["Autenticación por tokens (OpenID/OAuth, etc.)","Autenticación por prompt() en JavaScript","Autenticación por required en inputs"],correct:0},
{id:"UF7-021",uf:"UF7",q:"¿Qué describe mejor OpenID/OAuth?",opts:["Autenticación basada en tokens para integración con servicios de terceros","Un sistema para compilar CSS","Un formato alternativo a JSON"],correct:0},
{id:"UF7-022",uf:"UF7",q:"Que la API pueda ser propia o de terceros implica…",opts:["Que el cliente siempre puede elegir cualquier mecanismo sin restricciones","Que suele ser necesario usar un mecanismo compatible con la API","Que no se puede autenticar nunca contra APIs"],correct:1},
{id:"UF7-023",uf:"UF7",q:"Integración continua (CI) consiste en…",opts:["Ejecutar el CSS en el servidor y guardarlo en localStorage","Integrar cambios frecuentemente y validar (tests/build) de forma automatizada","Hacer deploy manual cada semana"],correct:1},
{id:"UF7-024",uf:"UF7",q:"GitHub Actions se estudia como…",opts:["Herramienta de integración continua (pipelines/automatización en GitHub)","Framework para construir SPAs","Gestor de paquetes alternativo a NPM"],correct:0},
{id:"UF7-025",uf:"UF7",q:"La 'gestión de secretos' en CI se refiere a…",opts:["Guardar contraseñas/tokens de forma segura para usarlos en workflows sin exponerlos en código","Comprimir el proyecto con ZIP para que no se vea","Ocultar variables con CSS"],correct:0},
{id:"UF7-026",uf:"UF7",q:"Una mala práctica clara en CI/CD respecto a secretos es…",opts:["Usar variables de entorno/secretos del repositorio","Hardcodear tokens/keys en el código o en el repo","Usar permisos mínimos para tokens"],correct:1},
{id:"UF7-027",uf:"UF7",q:"¿Qué es un despliegue en el contexto del temario?",opts:["La publicación/puesta en producción de la aplicación en un servidor/hosting","La creación de variables con let","El parseo del HTML para crear el DOM"],correct:0},
{id:"UF7-028",uf:"UF7",q:"¿Qué encaja con 'fundamentos del despliegue' para apps cliente?",opts:["Publicar archivos estáticos (HTML/CSS/JS) en un hosting/servidor accesible","Subir solo el package.json y nada más","Ejecutar NodeJS en el navegador del usuario"],correct:0},
{id:"UF7-029",uf:"UF7",q:"GitHub Pages se usa para…",opts:["Desplegar sitios/aplicaciones estáticas directamente desde un repositorio","Ejecutar bases de datos en el navegador","Reemplazar OAuth por Basic Auth"],correct:0},
{id:"UF7-030",uf:"UF7",q:"¿Qué servicios cloud de almacenamiento de objetos menciona el temario?",opts:["AWS S3 y Azure Blob Storage","AWS Lambda y Azure Functions","EC2 y VirtualBox"],correct:0},
{id:"UF7-031",uf:"UF7",q:"¿Qué describe mejor AWS S3 / Azure Blob Storage en este tema?",opts:["Servicios para alojar archivos estáticos (hosting de front-end)","Servicios para ejecutar SQL dentro del navegador","Frameworks para Vue"],correct:0},
{id:"UF7-032",uf:"UF7",q:"El despliegue mediante CI implica que…",opts:["Los cambios se construyen y despliegan automáticamente al pasar el pipeline","Se despliega a mano siempre desde el PC del alumno","Solo se despliega si el usuario hace logout"],correct:0},
{id:"UF7-033",uf:"UF7",q:"El orden lógico en un flujo CI/CD es…",opts:["Deploy → escribir código → tests","Escribir código → commit/push → build/tests → deploy","Tests → borrar repo → deploy"],correct:1},
{id:"UF7-034",uf:"UF7",q:"¿Qué tipo de apps obliga a adoptar un tipo de autenticación definido por el servidor?",opts:["Aplicaciones web convencionales basadas en páginas dinámicas creadas por el servidor","HTML estático sin servidor siempre","Un script suelto en NodeJS"],correct:0},
{id:"UF7-035",uf:"UF7",q:"En una SPA que consume API, ¿qué es común usar para no reenviar credenciales siempre?",opts:["Tokens (OAuth/OpenID o tokens propios)","CSS variables","Atributo pattern en inputs"],correct:0},
{id:"UF7-036",uf:"UF7",q:"¿Por qué Basic Auth aumenta la vulnerabilidad?",opts:["Porque las credenciales se envían en cada petición","Porque usa JSON en vez de XML","Porque el servidor no puede devolver 401"],correct:0},
{id:"UF7-037",uf:"UF7",q:"Cuando el servidor no permite acceso en Basic Auth, responde con…",opts:["Código 200 OK","Código 401 (no autorizado) y cabecera www-authenticate","Código 500 siempre"],correct:1},
{id:"UF7-038",uf:"UF7",q:"La ventaja clave de los tokens de GitHub frente a la contraseña es…",opts:["Puedes revocarlos sin cambiar la contraseña de la cuenta","No necesitan HTTPS nunca","Siempre dan permisos de administrador"],correct:0},
{id:"UF7-039",uf:"UF7",q:"¿Por qué es importante la gestión de secretos en CI con GitHub Actions?",opts:["Para evitar exponer tokens/keys en el repo y permitir despliegues seguros","Porque si no, no compila el HTML","Porque sin secretos no se puede usar CSS oscuro"],correct:0},
{id:"UF7-040",uf:"UF7",q:"Si una SPA NO usa lógica de servidor, el temario sugiere que…",opts:["No es posible autenticación en ningún caso","Se pueden elegir mecanismos de autenticación para controlar el acceso al cliente","Obligatoriamente debes usar sesiones de servidor"],correct:1},

// ── EXTRAS ───────────────────────────────────────────────────
{id:"EXT-001",uf:"EXT",q:"¿Qué devuelve Number('abc')?",opts:["0","undefined","NaN"],correct:2},
{id:"EXT-002",uf:"EXT",q:"¿Qué devuelve parseInt('3.9')?",opts:["4","3","3.9"],correct:1},
{id:"EXT-003",uf:"EXT",q:"¿Qué devuelve '5' - 3?",opts:["'53'","NaN","2"],correct:2},
{id:"EXT-004",uf:"EXT",q:"¿Qué devuelve '5' + 3?",opts:["8","NaN","'53'"],correct:2},
{id:"EXT-005",uf:"EXT",q:"¿Qué devuelve Boolean('')?",opts:["true","null","false"],correct:2},
{id:"EXT-006",uf:"EXT",q:"¿Qué devuelve Boolean(0)?",opts:["true","null","false"],correct:2},
{id:"EXT-007",uf:"EXT",q:"¿Qué devuelve typeof null?",opts:["null","undefined","object"],correct:2},
{id:"EXT-008",uf:"EXT",q:"¿Qué devuelve typeof []?",opts:["array","object","undefined"],correct:1},
{id:"EXT-009",uf:"EXT",q:"¿Qué devuelve typeof function(){}?",opts:["object","function","undefined"],correct:1},
{id:"EXT-010",uf:"EXT",q:"¿Qué devuelve NaN === NaN?",opts:["true","undefined","false"],correct:2},
{id:"EXT-011",uf:"EXT",q:"¿Cuál es la regex correcta para validar un email básico?",opts:["/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/","/^email@.*$/","/^[a-z]+@[a-z]+$/"],correct:0},
{id:"EXT-012",uf:"EXT",q:"¿Cuál es la regex para validar un DNI español (8 números + letra)?",opts:["/^[0-9]{8}[A-Za-z]$/","/^\\d+[A-Z]$/","/^[0-9]{8,9}$/"],correct:0},
{id:"EXT-013",uf:"EXT",q:"¿Cuál es la regex para validar un código postal español (5 dígitos exactos)?",opts:["/^\\d+$/","/^\\d{5}$/","/^[0-9]{4,6}$/"],correct:1},
{id:"EXT-014",uf:"EXT",q:"¿Cuál es la regex para una contraseña con mayúscula, minúscula, número y símbolo, mínimo 8?",opts:["/^.{8,}$/","/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[\\W_]).{8,}$/","/^[A-Za-z0-9]{8,}$/"],correct:1},
{id:"EXT-015",uf:"EXT",q:"¿Cuál es la regex para un teléfono español (con o sin +34 o 0034)?",opts:["/^[0-9]{9}$/","/^(\\+34|0034)?[6789]\\d{8}$/","/^[6789]\\d+$/"],correct:1},
{id:"EXT-016",uf:"EXT",q:"¿Cuál es la regex para un usuario de solo letras, números y guion bajo, entre 6 y 14 caracteres?",opts:["/^[a-zA-Z0-9_]{6,14}$/","/^\\w+$/","/^[a-z]{6,14}$/"],correct:0},
{id:"EXT-017",uf:"EXT",q:"En un formulario con JS, ¿en qué orden deben ir los bloques principales del script?",opts:["validar() → submit listener → const form","const form → validar() → submit listener","submit listener → const form → validar()"],correct:1},
{id:"EXT-018",uf:"EXT",q:"¿Qué hace form.reset()?",opts:["Elimina el formulario del DOM","Envía el formulario al servidor","Limpia todos los campos del formulario a sus valores iniciales"],correct:2},
{id:"EXT-019",uf:"EXT",q:"Para validar que al menos un checkbox está marcado, ¿qué usas?",opts:["document.querySelector('input[name=x]').checked","document.querySelectorAll('input[name=x]:checked').length > 0","document.getElementById('x').value !== ''"],correct:1},
{id:"EXT-020",uf:"EXT",q:"Para validar que un radio button está seleccionado, ¿qué usas?",opts:["querySelector con :checked","getElementById + .checked","querySelector sin :checked"],correct:0},,
{id:"EXT-021",uf:"EXT",q:"¿Cuál es la diferencia entre minlength y min en HTML?",opts:["Son idénticos","minlength es para longitud de texto; min es para valor numérico","min es para texto; minlength para números"],correct:1},
{id:"EXT-022",uf:"EXT",q:"¿Qué tipo de input se usa para teléfonos en HTML?",opts:["type='number'","type='text'","type='tel'"],correct:2},
{id:"EXT-023",uf:"EXT",q:"¿Qué hace JSON.stringify antes de guardar en localStorage?",opts:["Encripta el objeto","Convierte el objeto a string para que localStorage pueda guardarlo","Valida el objeto contra un esquema"],correct:1},
{id:"EXT-024",uf:"EXT",q:"¿Qué hace JSON.parse al leer de localStorage?",opts:["Convierte el string de vuelta a objeto JavaScript","Valida que el JSON sea correcto","Encripta el string"],correct:0},
{id:"EXT-025",uf:"EXT",q:"¿Qué devuelve parseInt('0010', 2)?",opts:["10","2","0010"],correct:1},
{id:"EXT-026",uf:"EXT",q:"¿Cuál es el resultado de null + 1?",opts:["null1","NaN","1"],correct:2},
{id:"EXT-027",uf:"EXT",q:"¿Cuál es el resultado de undefined + 1?",opts:["1","undefined1","NaN"],correct:2},
{id:"EXT-028",uf:"EXT",q:"¿Qué devuelve [] + [] en JavaScript?",opts:["[]","0","''"],correct:2},
{id:"EXT-029",uf:"EXT",q:"Para mostrar un mensaje de error en azul y borde naranja en el input, ¿qué clases necesita el CSS?",opts:[".error y .visible en el input",".mensaje-error (oculto por defecto), .mensaje-error.visible (visible), .campo input.error (borde naranja)","Solo .error en el span"],correct:1},
{id:"EXT-030",uf:"EXT",q:"¿Qué hace event.stopPropagation()?",opts:["Evita el comportamiento por defecto del navegador","Detiene la propagación del evento por el DOM","Borra el evento del elemento"],correct:1},

];

// ============================================================
// ESTADO
// ============================================================
const LS_KEY = 'dwec_matrix_v1';

let state = {
  uf: 'ALL',
  testSize: 30,
  test: [],
  idx: 0,
  answered: false,
  correct: 0,
  wrong: 0,
  errors: [],
  correctIds: loadDone(),
};

function loadDone(){
  try { return new Set(JSON.parse(localStorage.getItem(LS_KEY)||'[]')); }
  catch { return new Set(); }
}
function saveDone(){ localStorage.setItem(LS_KEY, JSON.stringify([...state.correctIds])); }

// ============================================================
// HELPERS
// ============================================================
function shuffle(arr){
  const a=arr.slice();
  for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
  return a;
}
function byUF(){ return state.uf==='ALL'?BANK:BANK.filter(q=>q.uf===state.uf); }
function pending(){ return byUF().filter(q=>!state.correctIds.has(q.id)); }
function calcGrade(t,c,w){ const p=Math.floor(w/3),n=Math.max(0,c-p); return {p,n,g:t?((n/t)*4).toFixed(2):'0.00'}; }

// ============================================================
// STATS
// ============================================================
function updateStats(){
  const pool=byUF(), pend=pending();
  document.getElementById('statTotal').textContent=pool.length;
  document.getElementById('statPending').textContent=pend.length;
  document.getElementById('statCorrect').textContent=state.correct;
  document.getElementById('statWrong').textContent=state.wrong;
  if(state.test.length){
    const {p,g}=calcGrade(state.test.length,state.correct,state.wrong);
    document.getElementById('statPenalty').textContent=p;
    document.getElementById('statGrade').textContent=g;
  } else {
    document.getElementById('statPenalty').textContent='0';
    document.getElementById('statGrade').textContent='—';
  }
}

// ============================================================
// TEST
// ============================================================
function buildTest(){
  const pool=pending();
  const size=Math.min(state.testSize,pool.length);
  if(!size) return [];
  return shuffle(pool).slice(0,size).map(q=>{
    const idx=shuffle([0,1,2]);
    const cShuf=idx.indexOf(q.correct);
    return {id:q.id,uf:q.uf,q:q.q,opts:idx.map(i=>q.opts[i]),correct:cShuf};
  });
}

function startTest(){
  state.test=buildTest();
  if(!state.test.length){alert('¡Banco agotado para esta UF! Reinicia el progreso.');return;}
  state.idx=0;state.answered=false;state.correct=0;state.wrong=0;state.errors=[];
  showArea('active');renderQ();
}

function renderQ(){
  const q=state.test[state.idx], total=state.test.length;
  document.getElementById('qBadge').textContent=q.uf;
  document.getElementById('qProg').textContent=`${state.idx+1} / ${total}`;
  document.getElementById('pfill').style.width=Math.round((state.idx/total)*100)+'%';
  document.getElementById('qText').textContent=q.q;

  const letters=['A','B','C'];
  const optEl=document.getElementById('options');
  optEl.innerHTML='';
  q.opts.forEach((opt,i)=>{
    const btn=document.createElement('button');
    btn.className='opt-btn';
    btn.innerHTML=`<span class="opt-letter">${letters[i]}</span><span>${opt}</span>`;
    btn.addEventListener('click',()=>choose(i));
    optEl.appendChild(btn);
  });

  const fb=document.getElementById('feedback');
  fb.style.display='none'; fb.className='feedback';
  const btnNext=document.getElementById('btnNext');
  btnNext.disabled=true;
  btnNext.textContent=state.idx>=total-1?'[ VER RESULTADO ]':'[ SIGUIENTE ]';
  state.answered=false;
  updateStats();
}

function choose(chosen){
  if(state.answered) return;
  state.answered=true;
  const q=state.test[state.idx];
  const isOk=chosen===q.correct;
  document.querySelectorAll('.opt-btn').forEach((b,i)=>{
    b.disabled=true;
    if(i===q.correct) b.classList.add('correct');
    if(i===chosen&&!isOk) b.classList.add('wrong');
  });
  const fb=document.getElementById('feedback');
  fb.style.display='block';
  if(isOk){
    state.correct++;state.correctIds.add(q.id);saveDone();
    fb.className='feedback ok'; fb.textContent='> CORRECTO';
  } else {
    state.wrong++;
    state.errors.push({uf:q.uf,q:q.q,yours:q.opts[chosen],correct:q.opts[q.correct]});
    fb.className='feedback bad'; fb.textContent=`> INCORRECTO — Correcta: ${q.opts[q.correct]}`;
  }
  document.getElementById('btnNext').disabled=false;
  updateStats();
}

function nextQ(){
  if(state.idx>=state.test.length-1){endTest();return;}
  state.idx++;renderQ();
}

function endTest(){
  const {p,n,g}=calcGrade(state.test.length,state.correct,state.wrong);
  showArea('result');
  let emoji=''; if(parseFloat(g)>=3.5)emoji=' // MATRIX MODE'; else if(parseFloat(g)>=2.5)emoji=' // LOADING...'; else emoji=' // TRY AGAIN';
  document.getElementById('resultGrade').textContent=`${g} / 4.00${emoji}`;
  document.getElementById('resultDetail').innerHTML=
    `ACIERTOS: <strong>${state.correct}</strong> &nbsp;|&nbsp; FALLOS: <strong>${state.wrong}</strong> &nbsp;|&nbsp; PENALIZ.: <strong>${p}</strong> &nbsp;|&nbsp; NETOS: <strong>${n}</strong>`;
  document.getElementById('btnShowErrors').style.display=state.errors.length?'inline-block':'none';
  updateStats();
}

// ============================================================
// AREAS
// ============================================================
function showArea(a){
  ['quizEmpty','quizActive','quizResult'].forEach(id=>document.getElementById(id).style.display='none');
  if(a==='empty') document.getElementById('quizEmpty').style.display='flex';
  if(a==='active') document.getElementById('quizActive').style.display='block';
  if(a==='result') document.getElementById('quizResult').style.display='flex';
}

// ============================================================
// ERRORES
// ============================================================
function renderErrors(errors){
  const list=document.getElementById('errorsList');
  list.innerHTML='';
  if(!errors.length){list.innerHTML='<p style="color:var(--text-dim);font-size:.85rem">Sin errores en este test. 100%</p>';return;}
  errors.forEach(e=>{
    const d=document.createElement('div');
    d.className='err-item';
    d.innerHTML=`<div class="err-uf">${e.uf}</div><div class="err-q">${e.q}</div><div class="err-your">✗ ${e.yours}</div><div class="err-ok">✓ ${e.correct}</div>`;
    list.appendChild(d);
  });
  document.getElementById('errorsPanel').style.display='block';
  document.getElementById('errorsPanel').scrollIntoView({behavior:'smooth'});
}

// ============================================================
// EVENTOS
// ============================================================
document.getElementById('ufButtons').addEventListener('click',e=>{
  const btn=e.target.closest('.uf-btn');if(!btn)return;
  document.querySelectorAll('.uf-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active'); state.uf=btn.dataset.uf; updateStats();
});

document.getElementById('sizeButtons').addEventListener('click',e=>{
  const btn=e.target.closest('.size-btn');if(!btn)return;
  document.querySelectorAll('.size-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active'); state.testSize=parseInt(btn.dataset.n);
});

document.getElementById('btnStart').addEventListener('click',startTest);
document.getElementById('btnNext').addEventListener('click',nextQ);
document.getElementById('btnEnd').addEventListener('click',()=>{if(confirm('¿Terminar el test?'))endTest();});
document.getElementById('btnReset').addEventListener('click',()=>{
  if(confirm('¿Reiniciar todo el progreso?')){
    state.correctIds=new Set();saveDone();
    state.correct=0;state.wrong=0;state.test=[];
    showArea('empty');updateStats();
  }
});
document.getElementById('btnNewTest').addEventListener('click',startTest);
document.getElementById('btnShowErrors').addEventListener('click',()=>renderErrors(state.errors));
document.getElementById('btnCloseErrors').addEventListener('click',()=>{document.getElementById('errorsPanel').style.display='none';});

// ============================================================
// INIT
// ============================================================
updateStats();
