// GRAND LINE CHALLENGE - ONE PIECE 🏴‍☠️
const preguntas = [
{pregunta:"¿Cómo se llama el protagonista de One Piece?",respuestas:["luffy","monkey d luffy","monkey d. luffy"]},
{pregunta:"¿Cómo se llama el espadachín de la tripulación del Sombrero de Paja?",respuestas:["zoro","roronoa zoro","roronoa"]},
{pregunta:"¿Qué objeto de paja lleva Luffy como sombrero?",respuestas:["sombrero de paja","un sombrero de paja","el sombrero de paja"]},
{pregunta:"¿Cómo se llama el barco de la tripulación después del Going Merry?",respuestas:["thousand sunny","sunny","el thousand sunny","el sunny"]},
{pregunta:"¿Quién es la navegante de los Sombrero de Paja?",respuestas:["nami"]},
{pregunta:"¿Cómo se llama el cocinero de la tripulación?",respuestas:["sanji","vinsmoke sanji","black leg sanji"]},
{pregunta:"¿Qué fruta del diablo comió Luffy?",respuestas:["gomu gomu no mi","gomu gomu","fruta goma goma","hito hito no mi modelo nika"]},
{pregunta:"¿Cuál es el sueño de Zoro?",respuestas:["ser el mejor espadachin","ser el mejor espadachín","ser el mejor espadachin del mundo","ser el mejor espadachín del mundo","convertirse en el mejor espadachin"]},
{pregunta:"¿Cómo se llama el reno médico de la tripulación?",respuestas:["chopper","tony tony chopper"]},
{pregunta:"¿Qué quiere encontrar Luffy para convertirse en el Rey de los Piratas?",respuestas:["one piece","el one piece","el tesoro one piece"]}
];
let preguntaActual=0, berries=0;
const puntosPorPregunta=20;
const preguntaTexto=document.getElementById("pregunta");
const respuestaInput=document.getElementById("respuesta");
const resultado=document.getElementById("resultado");
const puntosTexto=document.getElementById("puntos");
const botonResponder=document.getElementById("responder");
const botonReiniciar=document.getElementById("reiniciar");
const contador=document.getElementById("counter");
const progreso=document.getElementById("progress");
function normalizar(texto){return texto.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9 ]/g,"").replace(/\s+/g," ");}
function mostrarPregunta(){preguntaTexto.textContent=preguntas[preguntaActual].pregunta;contador.textContent=`MAPA ${String(preguntaActual+1).padStart(2,"0")} / ${preguntas.length}`;progreso.style.width=`${((preguntaActual+1)/preguntas.length)*100}%`;respuestaInput.value="";respuestaInput.focus();}
function verificarRespuesta(){
 const respuestaJugador=normalizar(respuestaInput.value);
 if(!respuestaJugador){resultado.textContent="¡Escribe tu respuesta antes de zarpar!";resultado.style.color="#ffc857";return;}
 const respuestasAceptadas=preguntas[preguntaActual].respuestas.map(normalizar);
 if(respuestasAceptadas.includes(respuestaJugador)){berries+=puntosPorPregunta;resultado.textContent=`¡Respuesta correcta, nakama! +${puntosPorPregunta} berries.`;resultado.style.color="#75f0bd";document.body.style.background="linear-gradient(145deg,#075b58,#032833)";alert(`¡Bien hecho! Ganaste ${puntosPorPregunta} berries.`);}
 else{resultado.textContent="¡Esa no era la ruta! ¡Sigue intentándolo, pirata!";resultado.style.color="#ff9a83";document.body.style.background="linear-gradient(145deg,#633c48,#032833)";alert("¡Respuesta incorrecta! El mar todavía guarda muchos secretos.");}
 puntosTexto.textContent=berries;preguntaActual++;
 if(preguntaActual<preguntas.length){botonResponder.disabled=true;setTimeout(()=>{resultado.textContent="";botonResponder.disabled=false;document.body.style.background="";mostrarPregunta();},1000);}
 else{terminarJuego();}
}
function terminarJuego(){preguntaTexto.textContent="¡Aventura completada, nakama!";contador.textContent="TESORO ENCONTRADO • 10 / 10";progreso.style.width="100%";respuestaInput.hidden=true;botonResponder.hidden=true;resultado.textContent=`¡Tu botín final es de ${berries} berries de ${preguntas.length*puntosPorPregunta}!`;resultado.style.color="#ffc857";botonReiniciar.hidden=false;}
function reiniciarJuego(){preguntaActual=0;berries=0;puntosTexto.textContent="0";respuestaInput.hidden=false;botonResponder.hidden=false;botonResponder.disabled=false;botonReiniciar.hidden=true;resultado.textContent="";document.body.style.background="";mostrarPregunta();}
botonResponder.addEventListener("click",verificarRespuesta);
respuestaInput.addEventListener("keydown",evento=>{if(evento.key==="Enter")verificarRespuesta();});
botonReiniciar.addEventListener("click",reiniciarJuego);
mostrarPregunta();