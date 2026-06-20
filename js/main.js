// noticias hardcodeadas (se mostrarán junto con las guardadas en localStorage)
let noticias = [
    {
        titulo: "Un estudiante sin título universitario resuelve con ChatGPT un problema matemático que mantuvo en jaque a expertos durante 60 años",
        descripcion: "La IA encontró en 80 minutos un enfoque que ningún humano había probado. Los matemáticos admiten: 'Todos partimos de una premisa equivocada'.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRb3sPcO4dEsfjX36uzZv0tG6AnJTwTuu-Xw&s"
    },
    {
        titulo: "Top 5 mejores looks de la Met Gala 2026 según críticos de Vogue",
        descripcion: "Del esqueleto enjoyado de Beyoncé al efecto 'mármol líquido' de Heidi Klum, pasando por Ayo Edebiri con un vestido que latía al ritmo de su corazón. Los críticos de Vogue eligieron los cinco outfits que convirtieron la alfombra roja en una galería de arte viviente.",
        imagen: "https://ew.com/thmb/5p-xhIw9L3HLUuUbmE3XXKOeMeI=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Sabrina-Carpenter-Jordan-Roth-Lisa-Met-Gala-050426-483bed10e2ae42c191ad2853afd3e822.jpg"
    },
    {
        titulo: "Ministra de Economía envía mensaje por error al grupo de WhatsApp del gabinete y desata crisis interna",
        descripcion: "'Estos no saben nada, yo soluciono todo mientras ellos se sacan selfies', escribió la funcionaria pensando que hablaba en privado con su asesor. El Presidente pidió 'reflexión interna' y tres secretarios ya presentaron renuncias indeclinables.",
        imagen: "https://fotos.perfil.com//2022/10/24/900/0/sergio-massa-1441266.jpg"
    },
    {
        titulo: "Alcaraz enciende las alarmas tras confirmar su ausencia en Roland Garros, y afirmar que no sabe si jugará Wimbledon",
        descripcion: "El tenista murciano sufrió una recaída en la zona del antebrazo que lo había marginado varios meses en 2025. Los médicos recomiendan reposo total y el equipo guarda silencio sobre los plazos. Mientras tanto, Jannik Sinner ya suma tres títulos consecutivos y extiende su ventaja en la cima del ranking. 'Es una pena, pero yo tengo que seguir', declaró el italiano al ser consultado",
        imagen: "https://estaticos-cdn.prensaiberica.es/clip/6c91762a-ac16-43c0-9d88-c23af0eb1b21_alta-libre-aspect-ratio_default_0.jpg"
    },
    {
        titulo: "Samanta Schweblin factura un millón de euros y los críticos todavía discuten si sus cuentos son geniales o perturbadores",
        descripcion: "La escritora argentina ganó el Premio Aena de Narrativa 2026, el más millonario de España, por su última colección de cuentos. El jurado habló de 'prosa hipnótica y mundos incómodos'. Los lectores, mientras tanto, siguen sin dormir después del tercer cuento.",
        imagen: "https://cdn.zendalibros.com/wp-content/uploads/2025/03/ivan_gimenez_-_seix_barral_02-scaled.jpg"
    },
    {
        titulo: "Aumentan un 200% las consultas por ansiedad laboral entre jóvenes",
        descripcion: "Profesionales de la salud mental alertan sobre una 'generación quemada' antes de los 30. Los principales desencadenantes son la sobrecarga laboral, el home office sin límites y el miedo constante a ser reemplazado. 'No es falta de voluntad, es falta de aire', resume una psicóloga especializada.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQeHcgQjyeO5CIs3XHD-jeO_ZWeB-ymg4CVQ&s"
    },
    {
        titulo: "Lewis Hamilton recordó 'quién es' y gana su primer carrera con Ferrari en Barcelona.",
        descripcion: "Tras un conmovedora interacción con un fanático, quien le gritó al siete veces campeón del mundo que 'recuerde quién es', Hamilton se hace con el Gran Premio de Barecelona, cortando con la implacable racha de Kimi Antonelli, quien actualmente ocupa su ex asiento en Mercedes. En redes, los usuarios hacen alusión a un meme de su actual pareja, Kim Kardashian, en el que ella afirma: 'Soy Kim Kardashian, puedo traer de vuelta lo que sea'.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJsnOZhh-ASdCrkdz7v2yTLGwLqN5sLW8sgZJklZxQ2A&s=10"
    }, 
    {
        titulo: "De los creadores del FOMO, ha llegado el 'F.O.B.O'",
        descripcion: "El nuevo término tendencia ya no es FOMO (fear of missing out), sino 'F.O.B.O': fear of becoming obsolete. Este acrónimo ha adquirido gran popularidad en redes sociales frente al avance de la inteligencia artificial, y expresa el pánico de estudiantes y profesionales por ser reemplazados por ella. ",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbpR__WRdS0k3R2mKJVkQVMVlQe261Lj1l9UHNygWtGg&s=10"
    },
    {
        titulo: "'You seem pretty sad for a girl so in love', el nuevo disco de Olivia Rodrigo que ha destronado a gigantes de la industria.",
        descripcion: "A tan solo una semana de su lanzamiento, el concepto del nuevo album estudio de Olivia Rodrigo sigue resultando fascinante. Tiene un lado A lleva por título 'Girl so in love' con canciones esperanzadoras y románticas. Mientras tanto, el lado B se titula 'You seem pretty sad' y se enfoca en la melancolía y el desgaste de las relaciones amorosas.",
        imagen: "https://pbs.twimg.com/media/HJVRhzAX0AEso0I.png"
    },
    {
        titulo: "Tendencias de Moda Invierno 2026",
        descripcion: "Las tendencias de invierno 2026 consolidan un guardarropa que equilibra la sofisticación atemporal con texturas audaces y siluetas envolventes, desplazando los clásicos neutros aburridos por paletas cargadas de personalidad. La temporada se define por el regreso de estructuras imponentes, el auge del estilo preppy reinventado y una fuerte inclinación hacia la comodidad maximalista",
        imagen: "https://media.gq.com.mx/photos/688d246a082baba75cbab0fb/16:9/w_2992,h_1683,c_limit/Ilustracio%CC%81n_mejores_tendencias_en_moda_masculina_para_oton%CC%83o-invierno_2025-2026%20(1).jpg"
    },
    {
        titulo: "Alivio en el petróleo",
        descripcion: "El petróleo Brent y WTI ha descendido a la zona de los $80 y $76-$77 por barril, respectivamente, impulsado por una menor prima de riesgo geopolítico tras un potencial acuerdo entre EE.UU. e Irán, la reapertura del Estrecho de Hormuz y una mayor oferta de crudo iraní. Esta caída se ve agravada por una desaceleración en la demanda global, particularmente en China y Europa, resultando en una corrección significativa de precios. Encuentre más análisis de mercado sobre la situación del petróleo en XTB.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUEZJNwGBMEguEbwzI3ATtP3soB4iXU7W0uVXIuGWDcQ&s=10"
    }, 
    {
        titulo: "Si fuera candidato, Messi ganaría la presidencia por goleada",
        descripcion: "En vísperas del torneo global, una consultora de opinión pública decidió armar una encuesta de simulación política bastante singular. Le preguntaron a los argentinos: si Lionel Messi y Diego Maradona fueran los únicos candidatos en un balotaje para elegir presidente de la Nación, ¿a quién votarían? El resultado fue un triunfo aplastante para el actual capitán: Messi obtuvo el 58,1% de los votos, frente a un escaso 9,9% para Maradona. El 31,3% restante aseguró que preferiría votar en blanco o no elegiría a ninguno.",
        imagen: "https://fotos.perfil.com/2022/12/21/trim/987/555/lio-1477363.jpg"
    }

];

const NEWS_KEY = "noticias";

function inicializarNoticias() {
    const raw = localStorage.getItem(NEWS_KEY);

    if (!raw || raw === "[]") {
        const noticiasConFecha = noticias.map(n => ({
            ...n,
            fecha: new Date().toISOString()
        }));

        localStorage.setItem(NEWS_KEY, JSON.stringify(noticiasConFecha));

        console.log("Noticias inicializadas en main.js");
    }
}

// Si el admin guardó noticias en localStorage, usarlas. Si no, usar las hardcodeadas
try {
    const raw = localStorage.getItem('noticias');
    if (raw) {
        const stored = JSON.parse(raw);
        if (Array.isArray(stored) && stored.length > 0) {
            noticias = stored;
        }
    }
} catch (e) {
    console.log('No se pudieron cargar noticias desde localStorage:', e);
}

// noticias en el dom
function mostrarNoticias(filtro = "") {
    const contenedor = document.getElementById('contenedor-noticias');
   
    contenedor.innerHTML = "";

    for (let i = 0; i < noticias.length; i++) {
        if (noticias[i].titulo.toLowerCase().includes(filtro.toLowerCase())) {
        
            // Contenedor de cada noticia
            const card = document.createElement('div');
            card.classList.add("noticia-card");
            

            // Imagen
            const img = document.createElement('img');
            img.src = noticias[i].imagen;
            img.style.width = "100%";

            // Título
            const titulo = document.createElement('h2');
            titulo.textContent = noticias[i].titulo;

            // Descripción
            const desc = document.createElement('p');
            desc.textContent = noticias[i].descripcion;

            // Agregar todo al card
            card.appendChild(img);
            card.appendChild(titulo);
            card.appendChild(desc);

            // Agregar card al contenedor
            contenedor.appendChild(card);
        }
    }

}

document.getElementById('buscador').addEventListener('input', function(event) {
    mostrarNoticias(event.target.value);
});

// Ejecutar al cargar
window.addEventListener('load', function() {
    inicializarNoticias();
    mostrarNoticias();
    
    // Verificar si el usuario está logueado y actualizar el texto del menú
    const tokenGuardado = sessionStorage.getItem("token");
    const enlaceLogin = document.getElementById("enlace-login");
    if (enlaceLogin) {
        if (tokenGuardado) {
    const usuario = JSON.parse(sessionStorage.getItem("usuario"));

    if (usuario) {
        enlaceLogin.innerHTML = `
            <img src="${usuario.image}" style="width:30px;height:30px;border-radius:50%;vertical-align:middle;">
            ${usuario.firstName}•(Panel de admin)
        `;
    } else {
        enlaceLogin.textContent = "👩🏻‍💻Loguearse";
    }}}
});