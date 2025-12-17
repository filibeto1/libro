document.addEventListener('DOMContentLoaded', function() {
    // ====================
    // DATOS DEL LIBRO CON FOTOS REALES
    // ====================
    
    const bookPages = [
        {
            id: 1,
            title: "Por Qué Te Elegí",
            subtitle: "El comienzo de nuestra historia",
            photo: "fotos/IMG-20250822-WA0013.jpg",
            photoCaption: "Nuestro primer viaje juntos - Agosto 2025",
            content: [
                "Te elegí porque desde el primer momento sentí una conexión única. No fue una decisión racional, sino del corazón. Algo en tu mirada, en tu sonrisa, en tu forma de ser, resonó profundamente conmigo.",
                "Recuerdo ese día como si fuera ayer. La manera en que la luz del atardecer acariciaba tu rostro, cómo tu risa llenaba el espacio, cómo cada palabra tuya parecía encajar perfectamente en mi mundo.",
                "Elegirte no fue difícil. Fue natural, como respirar. Supe que contigo quería construir algo real, algo que trascendiera lo superficial. Algo que tuviera raíces profundas y alas para volar alto."
            ]
        },
        {
            id: 2,
            title: "Por Qué Estoy Contigo",
            subtitle: "Cada día es una elección",
            photo: "fotos/IMG-20250822-WA0014.jpg",
            photoCaption: "Sonrisas compartidas - Agosto 2025",
            content: [
                "Estoy contigo porque cada día a tu lado es un regalo. Porque en tus abrazos encuentro paz, en tus palabras encuentro sabiduría, y en tu amor encuentro mi hogar.",
                "Estoy contigo porque has visto mis luces y mis sombras, y aun así me amas. Porque celebras mis victorias y me sostienes en mis derrotas. Porque crees en mí incluso cuando yo dudo.",
                "Esta elección diaria de estar contigo no es un sacrificio, es un privilegio. Es el reconocimiento de que en este vasto mundo, he encontrado a mi persona."
            ]
        },
        {
            id: 3,
            title: "Por Qué Me Gustas",
            subtitle: "Las pequeñas cosas que te hacen única",
            photo: "fotos/IMG-20250822-WA0015.jpg",
            photoCaption: "Aventuras compartidas - Agosto 2025",
            content: [
                "Me gusta la forma en que tus ojos brillan cuando hablas de lo que amas. Me gusta cómo tu risa es contagiosa y cómo tu entusiasmo puede iluminar hasta el día más gris.",
                "Me gustan tus gestos pequeños: cómo te arreglas el cabello cuando estás pensando, cómo frunces el ceño cuando lees algo interesante, cómo susurras 'te quiero' cuando crees que estoy dormido.",
                "Me gusta tu autenticidad. No necesitas fingir ser alguien que no eres, y esa genuinidad es lo más atractivo que he encontrado."
            ]
        },
        {
            id: 4,
            title: "Por Qué Te Quiero",
            subtitle: "Un sentimiento que crece cada día",
            photo: "fotos/IMG-20250822-WA0016.jpg",
            photoCaption: "Momentos especiales - Agosto 2025",
            content: [
                "Te quiero no solo por lo que eres, sino por lo que soy cuando estoy contigo. Te quiero porque has visto mis vulnerabilidades y, en lugar de alejarte, te has acercado más.",
                "Mi amor por ti es una decisión consciente que renuevo cada amanecer. Es elegirte entre millones, es preferir tu compañía sobre cualquier otra, es construir contigo un futuro que valga la pena.",
                "Este querer no es pasajero. Es un compromiso, una promesa, un juramento silencioso que renuevo cada vez que mis ojos encuentran los tuyos."
            ]
        },
        {
            id: 5,
            title: "Lo Que Más Admiro de Ti",
            subtitle: "Las cualidades que te hacen especial",
            photo: "fotos/IMG-20250822-WA0017.jpg",
            photoCaption: "Tu fuerza y determinación - Agosto 2025",
            content: [
                "Admiro tu fortaleza, esa capacidad que tienes para enfrentar los desafíos con la cabeza alta y el corazón valiente. Admiro cómo conviertes los obstáculos en oportunidades de crecimiento.",
                "Admiro tu bondad, esa cualidad que te hace preocuparte genuinamente por los demás. Admiro tu inteligencia emocional, esa sabiduría que te permite navegar por la vida con gracia.",
                "Pero sobre todo, admiro tu capacidad de amar. De amar profundamente, incondicionalmente, con toda la entrega que tu corazón es capaz de dar."
            ]
        },
        {
            id: 6,
            title: "Nuestros Sueños Juntos",
            subtitle: "Construyendo nuestro futuro",
            photo: "fotos/IMG-20250822-WA0018.jpg",
            photoCaption: "Planificando aventuras - Agosto 2025",
            content: [
                "Sueño con despertar a tu lado cada mañana, con ver cómo la luz del amanecer pinta suavemente tu rostro. Sueño con construir una vida llena de momentos simples pero significativos.",
                "Sueño con viajar a lugares nuevos, de mano en mano, descubriendo el mundo juntos. Sueño con esas conversaciones bajo cielos extranjeros y esas risas compartidas en calles desconocidas.",
                "Mi mayor sueño es simplemente seguir amándote, día tras día, año tras año. Es verte crecer, evolucionar, convertirte en la increíble persona que estás destinada a ser."
            ]
        },
        {
            id: 7,
            title: "Lo Que Has Cambiado en Mí",
            subtitle: "Tu influencia positiva",
            photo: "fotos/IMG-20250915-WA0013.jpg",
            photoCaption: "Días felices juntos - Septiembre 2025",
            content: [
                "Desde que llegaste a mi vida, todo cambió. Cambiaste mi forma de ver el mundo, de entender el amor, de valorar los momentos. Gracias a ti aprendí que la vulnerabilidad no es debilidad, sino fuerza.",
                "Inspirado por ti, me volví más paciente, más comprensivo, más agradecido. Aprendí a celebrar las pequeñas victorias y a encontrar belleza en lo ordinario.",
                "Eres el catalizador de mi crecimiento personal. Contigo no solo soy mejor persona, soy la persona que siempre quise ser."
            ]
        },
        {
            id: 8,
            title: "Promesas Para el Futuro",
            subtitle: "Compromiso eterno",
            photo: "fotos/WhatsApp Image 2025-12-16 at 9.43.06 AM.jpeg",
            photoCaption: "Recuerdos recientes - Diciembre 2025",
            content: [
                "Te prometo amarte en los días soleados y en los días lluviosos. En los momentos de risa y en los instantes de silencio. En la salud y en cualquier desafío que la vida nos presente.",
                "Prometo escucharte siempre, incluso cuando no hables. Prometo mirarte con los mismos ojos enamorados dentro de cincuenta años. Prometo recordar por qué te elegí.",
                "Esta promesa no tiene fecha de caducidad. Es para hoy, para mañana, para siempre. Es la base sobre la que construiremos nuestra vida juntos."
            ]
        },
        {
            id: 9,
            title: "Los Pequeños Detalles",
            subtitle: "Lo que hace especial cada día",
            photo: "fotos/WhatsApp Image 2025-12-16 at 9.43.07 AM (1).jpeg",
            photoCaption: "Momentos cotidianos - Diciembre 2025",
            content: [
                "Amo los detalles pequeños que solo nosotros conocemos: ese guiño cómplice en medio de una reunión, esa canción que nos hace sonreír al mismo tiempo, ese platillo que preparas especialmente para mí.",
                "Amo cómo guardas en tu memoria las cosas que me gustan. Cómo recuerdas que tomo el café sin azúcar, que mi libro favorito es ese, que me emociono con las puestas de sol.",
                "Son estos pequeños detalles los que convierten lo ordinario en extraordinario, los que transforman una relación en una historia de amor única y especial."
            ]
        },
        {
            id: 10,
            title: "Mi Mensaje Final",
            subtitle: "Para siempre juntos",
            photo: "fotos/WhatsApp Image 2025-12-16 at 9.43.08 AM.jpeg",
            photoCaption: "Nuestro amor hoy - Diciembre 2025",
            content: [
                "Si tuviera que resumir todo lo que siento por ti en un solo mensaje, sería este: Gracias.",
                "Gracias por elegirme cada día. Gracias por creer en mí. Gracias por tu paciencia, por tu comprensión, por tu amor incondicional.",
                "Este libro es solo el comienzo. Nuestra historia sigue escribiéndose con cada día que pasa. No sé qué nos depara el futuro, pero sí sé que quiero enfrentarlo a tu lado.",
                "Te amo hoy, te amaré mañana, y te amaré por todos los días que vendrán. Eres mi mayor aventura, mi más dulce paz, mi amor eterno."
            ]
        }
    ];

    // ====================
    // VARIABLES GLOBALES
    // ====================
    
    let currentPage = 0; // Índice actual (0-9)
    const totalPages = bookPages.length;
    const book = document.getElementById('book');
    const chaptersGrid = document.getElementById('chaptersGrid');
    let isAnimating = false;

    // ====================
    // INICIALIZACIÓN
    // ====================
    
    function init() {
        createBookPages();
        createChapterButtons();
        updatePageDisplay();
        setupEventListeners();
        setupModal();
        
        // Actualizar números
        document.getElementById('currentPage').textContent = currentPage + 1;
        document.getElementById('totalPages').textContent = totalPages;
        
        // Efecto de entrada
        setTimeout(() => {
            book.style.opacity = '1';
            book.style.transform = 'translateY(0)';
        }, 300);
    }

    // ====================
    // CREACIÓN DE PÁGINAS
    // ====================
    
    function createBookPages() {
        book.innerHTML = '';
        
        // Crear dos páginas iniciales
        for (let i = 0; i < 2 && i < totalPages; i++) {
            createPage(i, i === 0 ? 'left' : 'right');
        }
    }

    function createPage(pageIndex, position) {
        const pageData = bookPages[pageIndex];
        if (!pageData) return;
        
        const page = document.createElement('div');
        page.className = `page ${position}`;
        page.dataset.index = pageIndex;
        
        page.innerHTML = `
            <div class="page-content">
                <div class="page-header">
                    <div class="page-title">${pageData.title}</div>
                    <div class="page-subtitle">${pageData.subtitle}</div>
                    <div class="page-number">${pageData.id}</div>
                </div>
                
                <div class="page-body">
                    <div class="photo-container">
                        <img src="${pageData.photo}" alt="${pageData.photoCaption}" class="page-photo">
                        <div class="photo-caption">${pageData.photoCaption}</div>
                    </div>
                    
                    <div class="message-content">
                        ${pageData.content.map(paragraph => `<p>${paragraph}</p>`).join('')}
                    </div>
                </div>
            </div>
        `;
        
        book.appendChild(page);
    }

    // ====================
    // NAVEGACIÓN DEL LIBRO - ANIMACIÓN CORREGIDA
    // ====================
    
    function nextPage() {
        if (isAnimating || currentPage >= totalPages - 2) return;
        
        isAnimating = true;
        currentPage += 2;
        
        // Animación de voltear página
        const currentLeftPage = book.querySelector('.page.left');
        const currentRightPage = book.querySelector('.page.right');
        
        // Voltear página derecha
        currentRightPage.style.transform = 'rotateY(-180deg)';
        currentRightPage.style.zIndex = '3';
        
        // Después de la animación
        setTimeout(() => {
            // Remover páginas viejas
            book.innerHTML = '';
            
            // Crear nuevas páginas
            createPage(currentPage, 'left');
            createPage(currentPage + 1, 'right');
            
            // Preparar para animación de entrada
            const newLeftPage = book.querySelector('.page.left');
            const newRightPage = book.querySelector('.page.right');
            
            newLeftPage.style.opacity = '0';
            newRightPage.style.opacity = '0';
            newRightPage.style.transform = 'rotateY(180deg)';
            
            // Animación de entrada
            setTimeout(() => {
                newLeftPage.style.transition = 'opacity 0.5s ease';
                newRightPage.style.transition = 'opacity 0.5s ease, transform 0.8s ease';
                
                newLeftPage.style.opacity = '1';
                newRightPage.style.opacity = '1';
                newRightPage.style.transform = 'rotateY(0deg)';
                
                // Reproducir sonido de página
                playPageSound();
                
                // Actualizar display
                updatePageDisplay();
                
                // Resetear estado
                setTimeout(() => {
                    isAnimating = false;
                }, 500);
            }, 50);
        }, 500);
    }

    function prevPage() {
        if (isAnimating || currentPage <= 0) return;
        
        isAnimating = true;
        currentPage -= 2;
        
        // Animación de voltear página hacia atrás
        const currentLeftPage = book.querySelector('.page.left');
        const currentRightPage = book.querySelector('.page.right');
        
        // Voltear página izquierda
        currentLeftPage.style.transform = 'rotateY(180deg)';
        currentLeftPage.style.zIndex = '3';
        
        // Después de la animación
        setTimeout(() => {
            // Remover páginas viejas
            book.innerHTML = '';
            
            // Crear nuevas páginas
            createPage(currentPage, 'left');
            createPage(currentPage + 1, 'right');
            
            // Preparar para animación de entrada
            const newLeftPage = book.querySelector('.page.left');
            const newRightPage = book.querySelector('.page.right');
            
            newLeftPage.style.opacity = '0';
            newRightPage.style.opacity = '0';
            newLeftPage.style.transform = 'rotateY(-180deg)';
            
            // Animación de entrada
            setTimeout(() => {
                newLeftPage.style.transition = 'opacity 0.5s ease, transform 0.8s ease';
                newRightPage.style.transition = 'opacity 0.5s ease';
                
                newLeftPage.style.opacity = '1';
                newRightPage.style.opacity = '1';
                newLeftPage.style.transform = 'rotateY(0deg)';
                
                // Reproducir sonido de página
                playPageSound();
                
                // Actualizar display
                updatePageDisplay();
                
                // Resetear estado
                setTimeout(() => {
                    isAnimating = false;
                }, 500);
            }, 50);
        }, 500);
    }

    function goToPage(pageNumber) {
        // Asegurar que sea número par para mostrar dos páginas
        const targetPage = Math.floor((pageNumber - 1) / 2) * 2;
        
        if (targetPage === currentPage || isAnimating || targetPage < 0 || targetPage >= totalPages) {
            return;
        }
        
        isAnimating = true;
        currentPage = targetPage;
        
        // Animación rápida de cambio
        const currentLeftPage = book.querySelector('.page.left');
        const currentRightPage = book.querySelector('.page.right');
        
        if (currentLeftPage && currentRightPage) {
            currentLeftPage.style.opacity = '0';
            currentRightPage.style.opacity = '0';
            currentLeftPage.style.transform = 'translateX(-20px)';
            currentRightPage.style.transform = 'translateX(20px)';
        }
        
        setTimeout(() => {
            // Remover páginas viejas
            book.innerHTML = '';
            
            // Crear nuevas páginas
            createPage(currentPage, 'left');
            createPage(currentPage + 1, 'right');
            
            // Preparar para animación de entrada
            const newLeftPage = book.querySelector('.page.left');
            const newRightPage = book.querySelector('.page.right');
            
            newLeftPage.style.opacity = '0';
            newRightPage.style.opacity = '0';
            newLeftPage.style.transform = 'translateX(-20px)';
            newRightPage.style.transform = 'translateX(20px)';
            
            // Animación de entrada
            setTimeout(() => {
                newLeftPage.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                newRightPage.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                
                newLeftPage.style.opacity = '1';
                newRightPage.style.opacity = '1';
                newLeftPage.style.transform = 'translateX(0)';
                newRightPage.style.transform = 'translateX(0)';
                
                // Actualizar display
                updatePageDisplay();
                
                // Resetear estado
                setTimeout(() => {
                    isAnimating = false;
                }, 400);
            }, 50);
        }, 300);
    }

    // ====================
    // FUNCIONES AUXILIARES
    // ====================
    
    function updatePageDisplay() {
        // Actualizar número de página
        document.getElementById('currentPage').textContent = currentPage + 1;
        
        // Actualizar botones de capítulos
        document.querySelectorAll('.chapter-btn').forEach(btn => {
            const btnPage = parseInt(btn.dataset.page);
            btn.classList.toggle('active', btnPage === currentPage + 1);
        });
        
        // Actualizar estado de botones de navegación
        document.getElementById('prevPage').disabled = currentPage <= 0;
        document.getElementById('nextPage').disabled = currentPage >= totalPages - 2;
    }

    function createChapterButtons() {
        chaptersGrid.innerHTML = '';
        
        const chapterIcons = ['📖', '❤️', '✨', '💫', '🌟', '🌙', '☀️', '🌈', '🌹', '💌'];
        
        bookPages.forEach((page, index) => {
            const chapterBtn = document.createElement('button');
            chapterBtn.className = 'chapter-btn';
            chapterBtn.dataset.page = page.id;
            
            chapterBtn.innerHTML = `
                <span class="chapter-icon">${chapterIcons[index]}</span>
                ${page.title}
            `;
            
            chapterBtn.addEventListener('click', () => {
                if (!isAnimating) {
                    goToPage(page.id);
                }
            });
            
            chaptersGrid.appendChild(chapterBtn);
        });
    }

    function playPageSound() {
        const sound = document.getElementById('pageTurnSound');
        if (sound) {
            sound.currentTime = 0;
            sound.play().catch(e => console.log("Sonido no disponible"));
        }
    }

    // ====================
    // MODAL Y EVENTOS
    // ====================
    
    function setupModal() {
        const modal = document.getElementById('letterModal');
        const openBtn = document.getElementById('openLetter');
        const closeBtn = document.getElementById('closeModal');
        
        openBtn.addEventListener('click', () => {
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
        
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }

    function setupEventListeners() {
        // Botones de navegación
        document.getElementById('prevPage').addEventListener('click', prevPage);
        document.getElementById('nextPage').addEventListener('click', nextPage);
        
        // Navegación con teclado
        document.addEventListener('keydown', (e) => {
            if (isAnimating) return;
            
            if (e.key === 'ArrowRight') {
                nextPage();
            } else if (e.key === 'ArrowLeft') {
                prevPage();
            } else if (e.key === 'Escape') {
                const modal = document.getElementById('letterModal');
                if (modal.style.display === 'flex') {
                    modal.style.display = 'none';
                    document.body.style.overflow = 'auto';
                }
            }
        });
        
        // Swipe para móviles
        let touchStartX = 0;
        let touchEndX = 0;
        
        book.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });
        
        book.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        });
        
        function handleSwipe() {
            if (isAnimating) return;
            
            const swipeThreshold = 50;
            const difference = touchStartX - touchEndX;
            
            if (Math.abs(difference) > swipeThreshold) {
                if (difference > 0) {
                    // Swipe izquierda = siguiente página
                    nextPage();
                } else {
                    // Swipe derecha = página anterior
                    prevPage();
                }
            }
        }
    }

    // ====================
    // INICIAR APLICACIÓN
    // ====================
    
    init();
});