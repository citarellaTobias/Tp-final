const contacts = [
    {
        id: 1,
        name: 'Pablo',
        last_time_connected: 'Jueves a las 14:20',
        is_connected: false,
        profile_img: '/chat-1.jpg',
        state: 'En modo silencio.',
        messages: [
            {
                id: 1,
                author: 'YO',
                content: "Pablito paga la plata del asado",
                timestamp: '16:17'
            },
            {
                id: 2,
                author: 'Pablo',
                content: "Dale, ya te la paso",
                timestamp: '16:18'
            }
        ]
    },
    {
        id: 2,
        name: 'Juan',
        last_time_connected: 'En línea',
        is_connected: true,
        profile_img: '/chat-2.jpg',
        state: 'Todo bien, solo cansado.',
        messages: [
            {
                id: 1,
                author: 'YO',
                content: "Ganaron ayer?",
                timestamp: '16:17'
            },
            {
                id: 2,
                author: 'Juan',
                content: "si.",
                timestamp: '16:18'
            }
        ]
    },
    {
        id: 3,
        name:'Pedro',
        last_time_connected:'En línea',
        is_connected: true,
        profile_img: '/chat-3.jpg',
        state: 'Pensando más de lo que debería.',
        messages: [
            {
                id: 1,
                author:'Yo',
                content: "Hola, como estas?",
                timestamp: '10:30'
            },
            {
                id: 2,
                author:'Pedro',
                content: "hola, estoy bien, gracias por preguntar.",
                timestamp: '10:32'
            }
        ]
    },
    {
        id: 4,
        name:'Jorge',
        last_time_connected:'En línea',
        is_connected: true,
        profile_img: '/chat-4.jpg',
        state: 'Aprendiendo a soltar.',
        messages: [
            {
                id: 1,
                author:'Yo',
                content: "Hola, Jorge!",
                timestamp: '11:00'
            },
            {
                id: 2,
                author:'Jorge',
                content: "Hola! Que tal?",
                timestamp: '11:05'
            }

        ]
    },
        {
        id: 5,
        name:'Ana',
        last_time_connected:'Ayer a las 20:30',
        is_connected: false,
        profile_img: '/chat-5.jpg',
        state: 'Enfocado en lo que importa.',
        messages: [
            {
                id: 1,  
                author:'Ana',
                content: "Hola, mañana te llamo.",
                timestamp: '20:25'
            },
            {
                id: 2,
                author:'Yo',
                content: "Dale, hablamos mañana.",
                timestamp: '20:26'
            }
        ]
    },
        {
        id: 6,
        name:'Lucia',
        last_time_connected:'En línea',
        is_connected: true,
        profile_img: '/chat-6.jpg',
        state: 'A veces no responder también es una respuesta.',
        messages: [
            {
                id: 1,
                author:'Lucia',
                content: "Hola lucia, como estas?",
                timestamp: '22:10'
            },
            {
                id: 2,
                author:'Yo',
                content: "Hola, estoy bien, y vos?",
                timestamp: '22:12'
            }
        ]
    },
    {
        id: 7,
        name: 'Sofía',
        last_time_connected: 'hoy a las 07:45',
        is_connected: false,
        profile_img: '/chat-7.webp',
        state: 'Disfrutando del momento.',
        messages: [
            { 
                id: 1, 
                author: 'Sofía', 
                content: 'Hola, necesito que me ayudes con un proyecto de la facultad.', 
                timestamp: '07:30' 
            },
            {
                id: 2,
                author: 'Yo',
                content: 'Hola Sofi, obvio, ¿de qué se trata?',
                timestamp: '07:32'
            }
        ]
    },
    {
        id: 8,
        name: 'Mateo',
        last_time_connected: 'En línea',
        is_connected: true,
        profile_img: '/chat-8.webp',
        state: 'Dejando que todo fluya.',
        messages: [
            { 
                id: 1,
                author: 'Mateo', 
                content: 'Hola, hoy jugamos?', 
                timestamp: '17:00' 
            },
            {
                id: 2,
                author: 'Yo', 
                content: 'Hola, sí, a qué hora?', 
                timestamp: '17:05'
            }
        ]
    },
    {
        id: 9,
        name: 'Valentina',
        last_time_connected: 'Ayer a las 22:15',
        is_connected: false,
        profile_img: '/chat-9.jpg',
        state: 'Trabajando en mí.',
        messages: [
            { 
                id: 1, 
                author: 'Valentina', 
                content: 'Hola amigo.Cómo estás?', 
                timestamp: '20:30' 
            },
            {
                id: 2,
                author: 'Yo', 
                content: 'Hola Valen, bien,vos?', 
                timestamp: '20:32'
            }
        ]
    },
    {
        id: 10,
        name: 'Lucas',
        last_time_connected: 'Ult. vez hoy a las 11:16',
        is_connected: true,
        profile_img: '/chat-10.webp',
        state: 'Sin ganas de hablar, pero todo en orden.',
        messages: [
            { 
                id: 1, 
                author: 'Lucas', 
                content: 'Hola querido, como va todo?', 
                timestamp: '11:15' 
            },
            {
                id: 2,
                author: 'Yo', 
                content: 'Loco, todo ok, vos?', 
                timestamp: '11:17'
            }
        ]
    },
    {
        id: 11,
        name: 'Martina',
        last_time_connected: 'En línea',
        is_connected: false,
        profile_img: '/chat-11.jpg',
        state: 'En línea, pero no disponible.',
        messages: [
            {   id: 1, 
                author: 'Yo', 
                content: 'Hola, Martina! ¿Cómo estás? Hace tiempo que no hablamos.', 
                timestamp: '10:00' 
            },
            {
                id: 2,
                author: 'Martina',
                content: 'Hola Tobi! Estoy bien, gracias. Sí, ha pasado un tiempo. ¿Y tú?',
                timestamp: '10:05'
            }
        ]
    },
    {
        id: 12,
        name: 'Alejandro',
        last_time_connected: 'En línea',
        is_connected: true,
        profile_img: '/chat-12.jpg',
        state: 'Pausando un poco.',
        messages: [
            { 
                id: 1, 
                author: 'Yo', 
                content: 'Hola Alejandro ¿cómo estás?', 
                timestamp: '20:00' 
            },
            {
                id: 2,
                author: 'Alejandro',
                content: 'Hola, todo bien, gracias. ¿Y tú?',
                timestamp: '20:05'
            }
        ]
    },
    {
        id: 13,
        name: 'Camila',
        last_time_connected: 'En linea',
        is_connected: true,
        profile_img: '/chat-13.jpeg',
        state: 'Todo pasa, siempre.',
        messages: [
            { 
                id: 1, 
                author: 'Camila', 
                content: 'Para mañana tenemos que estudiar juntos.', 
                timestamp: '15:45' 
            },
            {
                id: 2,
                author: 'Yo',
                content: 'Daleee',
                timestamp: '15:50'
            },
            {
                id: 3,
                author: 'Camila',
                content: 'A las 17 x discord?',
                timestamp: '15:50'
            },
            {
                id: 4,
                author: 'Yo',
                content: 'sisi, dale',
                timestamp: '15:51'
            }
        ]
    },
    {
        id: 14,
        name: 'Diego',
        last_time_connected: 'Ayer a las 09:30',
        is_connected: false,
        profile_img: '/chat-14.jpg',
        state: 'Si no respondo, estoy descansando.',
        messages: [
            { 
                id: 1, 
                author: 'Yo', 
                content: 'Hola amigo, quiero que vayamos al cine este finde.', 
                timestamp: '06:30' 
            },
            { 
                id: 2, 
                author: 'Diego', 
                content: 'Dale, me parece una buena idea.', 
                timestamp: '06:39' 
            }
        ]
    },
    {
        id: 15,
        name: 'Luciano',
        last_time_connected: 'En linea',
        is_connected: true,
        profile_img: '/chat-15.jpg',
        state: 'Mente en calma, corazón tranquilo.',
        messages: [
            { 
                id: 1, 
                author: 'Yo', 
                content: 'Hola amigo, quiero que vayamos al cine este finde.', 
                timestamp: '06:30' 
            },
            { 
                id: 2, 
                author: 'Luciano', 
                content: 'Dale, me parece una buena idea.', 
                timestamp: '06:39' 
            }
        ]
    },
    {
        id: 16,
        name: 'Fernanda',
        last_time_connected: 'Ayer a las 18:45',
        is_connected: false,
        profile_img: '/chat-16.jpeg',
        state: 'Prefiero la paz antes que tener razón.',
        messages: [
            { 
                id: 1, 
                author: 'Yo', 
                content: 'Hola amigo, quiero que vayamos al cine este finde.', 
                timestamp: '06:30' 
            },
            { 
                id: 2, 
                author: 'Fernanda', 
                content: 'Dale, me parece una buena idea.', 
                timestamp: '06:39' 
            }
        ]
    },
    {
        id: 17,
        name: 'Nicolás',
        last_time_connected: 'En linea',
        is_connected: true,
        profile_img: '/chat-17.jpg',
        state: 'Viviendo sin explicaciones.',
        messages: [
            { 
                id: 1, 
                author: 'Yo', 
                content: 'Hola amigo, quiero que vayamos al cine este finde.', 
                timestamp: '06:30' 
            },
            { 
                id: 2, 
                author: 'Nicolas', 
                content: 'Dale, me parece una buena idea.', 
                timestamp: '06:39' 
            }
        ]
    },
    {
        id: 18,
        name: 'Paula',
        last_time_connected: 'Lunes a las 12:00',
        is_connected: false,
        profile_img: '/chat-18.jpg',
        state: 'Sin prisa, pero sin pausa.',
        messages: [
            { 
                id: 1, 
                author: 'Yo', 
                content: 'Hola amiga, quiero que vayamos al cine este finde.', 
                timestamp: '06:30' 
            },
            { 
                id: 2, 
                author: 'Paula', 
                content: 'Dale, me parece una buena idea.', 
                timestamp: '06:39' 
            }
        ]
    },
    {
        id: 19,
        name: 'Diego A.',
        last_time_connected: 'En linea',
        is_connected: true,
        profile_img: '/chat-19.jpeg',
        state: 'No espero nada, valoro todo.',
        messages: [
            { 
                id: 1, 
                author: 'Yo', 
                content: 'Hola amigo, quiero que vayamos al cine este finde.', 
                timestamp: '06:30' 
            },
            { 
                id: 2, 
                author: 'Diego', 
                content: 'Dale, me parece una buena idea.', 
                timestamp: '06:39' 
            }
        ]
    },
    {
        id: 20,
        name: 'Mariana',
        last_time_connected: 'Miercoles a las 16:30',
        is_connected: false,
        profile_img: '/chat-20.jpg',
        state: 'A veces desaparecer también es cuidarse.',
        messages: [
            { 
                id: 1, 
                author: 'Yo', 
                content: 'Hola mari, quiero que vayamos al cine este finde.', 
                timestamp: '06:30' 
            },
            { 
                id: 2, 
                author: 'Mariana', 
                content: 'Dale, me parece una buena idea.', 
                timestamp: '06:39' 
            }
        ]
    },
    {
        id: 21,
        name: 'Santiago',
        last_time_connected: 'En linea',
        is_connected: true,
        profile_img: '/chat-21.jpg',
        state: 'Más acción, menos palabras.',
        messages: [
            { 
                id: 1, 
                author: 'Yo', 
                content: 'Hola Santii, quiero que vayamos al cine este finde.', 
                timestamp: '06:30' 
            },
            { 
                id: 2, 
                author: 'santiago', 
                content: 'Dale, me parece una buena idea.', 
                timestamp: '06:39' 
            }
        ]
    },
    {
        id: 22,
        name: 'Carolina',
        last_time_connected: 'Viernes a las 14:00',
        is_connected: false,
        profile_img: '/chat-22.jpg',
        state: 'En busca de equilibrio.',
        messages: [
            { 
                id: 1, 
                author: 'Yo', 
                content: 'Hola caro, quiero que vayamos a un Escape Room este finde.', 
                timestamp: '06:30' 
            },
            { 
                id: 2, 
                author: 'Carolina', 
                content: 'Dale, me parece una buena idea.', 
                timestamp: '06:39' 
            }
        ]
    },
    {
        id: 23,
        name: 'Tomás',
        last_time_connected: 'En linea',
        is_connected: true,
        profile_img: '/chat-23.jpeg',
        state: 'Lo simple también es suficiente.',
        messages: [
            { 
                id: 1, 
                author: 'Yo', 
                content: 'Hola amigo, quiero que vayamos al cine este finde.', 
                timestamp: '06:30' 
            },
            { 
                id: 2, 
                author: 'Tomas', 
                content: 'Dale, me parece una buena idea.', 
                timestamp: '06:39' 
            }
        ]
    },
    {
        id: 24,
        name: 'Ariana',
        last_time_connected: 'Ayer a las 19:00',
        is_connected: false,
        profile_img: '/chat-24.jpg',
        state: 'Agradecido por lo bueno y por lo malo.',
        messages: [
            { 
                id: 1, 
                author: 'Yo', 
                content: 'Hola amiga, quiero que vayamos al cine este finde.', 
                timestamp: '06:30' 
            },
            { 
                id: 2, 
                author: 'Ariana', 
                content: 'Dale, me parece una buena idea.', 
                timestamp: '06:39' 
            }
        ]
    },
    {
        id: 25,
        name: 'Rubén',
        last_time_connected: 'En linea',
        is_connected: true,
        profile_img: '/chat-25.jpg',
        state: 'Dejando que el tiempo hable.',
        messages: [
            { 
                id: 1, 
                author: 'Yo', 
                content: 'Hola amigo, quiero que vayamos al cine este finde.', 
                timestamp: '06:30' 
            },
            { 
                id: 2, 
                author: 'Ruben', 
                content: 'Dale, me parece una buena idea.', 
                timestamp: '06:39' 
            }
        ]
    },
    {
        id: 26,
        name: 'Isabel',
        last_time_connected: 'Ult. vez ayer hace 5 min',
        is_connected: false,
        profile_img: '/chat-26.jpg',
        state: 'Todo a su tiempo.',
        messages: [
            { 
                id: 1, 
                author: 'Yo', 
                content: 'Hola isa, quiero que vayamos vayamos al teatro', 
                timestamp: '06:30' 
            },
            { 
                id: 2, 
                author: 'Isabel', 
                content: 'Dale, me parece una buena idea.', 
                timestamp: '06:39' 
            }
        ]
    }
]

export default contacts