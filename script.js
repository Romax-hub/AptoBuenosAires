// VARIABLES GLOBALES
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.carousel-item');
const dots = document.querySelectorAll('.nav-dot');

// NAVEGACIÓN DEL SIDEBAR
document.addEventListener('DOMContentLoaded', function() {
    // Manejar clicks en el menú de navegación
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remover clase active de todos los links
            navLinks.forEach(nl => nl.classList.remove('active'));
            // Agregar clase active al link clickeado
            this.classList.add('active');
            
            // Ocultar todas las secciones
            sections.forEach(section => section.classList.remove('active'));
            // Mostrar la sección correspondiente
            const targetSection = this.getAttribute('data-section');
            document.getElementById(targetSection).classList.add('active');
            
            // Cerrar sidebar en móvil después de hacer click
            if (window.innerWidth <= 768) {
                toggleSidebar();
            }
        });
    });

    // Manejar el menú hamburguesa
    const menuToggle = document.getElementById('menuToggle');
    menuToggle.addEventListener('click', toggleSidebar);

    // Cerrar sidebar al hacer click fuera de él en móvil
    document.addEventListener('click', function(e) {
        const sidebar = document.getElementById('sidebar');
        const menuToggle = document.getElementById('menuToggle');
        
        if (window.innerWidth <= 768 && 
            !sidebar.contains(e.target) && 
            !menuToggle.contains(e.target) &&
            sidebar.classList.contains('show')) {
            toggleSidebar();
        }
    });

    // Manejar redimensionamiento de ventana
    window.addEventListener('resize', function() {
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.getElementById('mainContent');
        
        if (window.innerWidth > 768) {
            sidebar.classList.remove('show');
            sidebar.classList.remove('hidden');
            mainContent.classList.remove('expanded');
        } else {
            sidebar.classList.add('hidden');
            mainContent.classList.add('expanded');
        }
    });

    // Inicializar carousel
    showSlide(currentSlideIndex);
});

// FUNCIÓN PARA TOGGLE DEL SIDEBAR
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('mainContent');
    const menuToggle = document.getElementById('menuToggle');
    
    if (window.innerWidth <= 768) {
        // En móvil: mostrar/ocultar sidebar
        sidebar.classList.toggle('show');
        sidebar.classList.toggle('hidden');
        
        // Cambiar ícono del botón
        const icon = menuToggle.querySelector('i');
        if (sidebar.classList.contains('show')) {
            icon.className = 'fas fa-times';
        } else {
            icon.className = 'fas fa-bars';
        }
    } else {
        // En desktop: expandir/contraer contenido
        sidebar.classList.toggle('hidden');
        mainContent.classList.toggle('expanded');
    }
}

// FUNCIONES DEL CAROUSEL
function showSlide(index) {
    // Ocultar todas las slides
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Mostrar slide actual
    if (slides[index]) {
        slides[index].classList.add('active');
        dots[index].classList.add('active');
    }
}

function changeSlide(direction) {
    currentSlideIndex += direction;
    
    // Loop del carousel
    if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0;
    } else if (currentSlideIndex < 0) {
        currentSlideIndex = slides.length - 1;
    }
    
    showSlide(currentSlideIndex);
}

function currentSlide(index) {
    currentSlideIndex = index - 1; // -1 porque el índice empieza en 0
    showSlide(currentSlideIndex);
}

// AUTOPLAY DEL CAROUSEL (OPCIONAL)
// Descomenta las siguientes líneas si quieres que el carousel se mueva automáticamente
/*
function startAutoPlay() {
    setInterval(function() {
        changeSlide(1);
    }, 5000); // Cambia cada 5 segundos
}

// Llamar la función para iniciar autoplay
// startAutoPlay();
*/

// FUNCIONES ADICIONALES PARA EL CAROUSEL
// Pausar autoplay cuando el usuario interactúa
function pauseAutoPlay() {
    // Aquí puedes agregar lógica para pausar el autoplay
    // cuando el usuario haga hover o interactúe con el carousel
}

// MANEJAR CLICKS EN BOTONES DE CONTACTO
document.addEventListener('DOMContentLoaded', function() {
    // Agregar eventos a los botones de contacto
    const contactBtns = document.querySelectorAll('.contact-btn');
    
    contactBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Agregar efecto visual al hacer click
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    
    // Manejar específicamente los enlaces de WhatsApp
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
    whatsappLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Detectar si es móvil o desktop
            const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
            
            if (!isMobile) {
                // En desktop, asegurar que se abra WhatsApp Web
                e.preventDefault();
                const phoneNumber = '573057541509';
                const message = 'Hola, estoy interesado en el apartamento en alquiler';
                const whatsappURL = `https://web.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;
                window.open(whatsappURL, '_blank');
            }
            // En móvil, deja que el enlace wa.me funcione normalmente
        });
    });
    
    // Animación especial para botones de contacto
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });

    // Observar botones de contacto para animación
    document.querySelectorAll('.contact-btn').forEach((btn, index) => {
        btn.style.opacity = '0';
        btn.style.transform = 'translateY(20px)';
        btn.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(btn);
    });
});

// EFECTOS ADICIONALES
// Smooth scroll para una mejor experiencia
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// FUNCIONES UTILITARIAS
// Función para cambiar imágenes del carousel dinámicamente
function updateCarouselImages(newImages) {
    // newImages debe ser un array de objetos con src y alt
    // Ejemplo: [{src: 'nueva-imagen.jpg', alt: 'Descripción'}, ...]
    
    const carouselItems = document.querySelectorAll('.carousel-item');
    
    newImages.forEach((image, index) => {
        if (carouselItems[index] && carouselItems[index].querySelector('img')) {
            const img = carouselItems[index].querySelector('img');
            img.src = image.src;
            img.alt = image.alt;
        }
    });
}

// Función para actualizar información de ubicación
function updateLocationInfo(newLocationData) {
    // newLocationData debe ser un array de objetos con icon y text
    // Ejemplo: [{icon: 'fas fa-map-marker-alt', text: 'Nueva dirección'}, ...]
    
    const locationDetails = document.querySelectorAll('.location-detail');
    
    newLocationData.forEach((location, index) => {
        if (locationDetails[index]) {
            const icon = locationDetails[index].querySelector('i');
            const text = locationDetails[index].querySelector('span');
            
            if (icon && text) {
                icon.className = location.icon;
                text.textContent = location.text;
            }
        }
    });
}

// Función para actualizar lista de documentos
function updateDocumentsList(categoryIndex, newDocuments) {
    // categoryIndex: 0, 1, 2 (Personales, Garantías, Pagos)
    // newDocuments: array de strings con los nuevos documentos
    
    const documentCategories = document.querySelectorAll('.document-category');
    
    if (documentCategories[categoryIndex]) {
        const documentList = documentCategories[categoryIndex].querySelector('.document-list');
        
        // Limpiar lista actual
        documentList.innerHTML = '';
        
        // Agregar nuevos documentos
        newDocuments.forEach(doc => {
            const li = document.createElement('li');
            li.textContent = doc;
            documentList.appendChild(li);
        });
    }
}

// EFECTOS VISUALES ADICIONALES
// Animación de entrada para elementos cuando se hacen visibles
function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });

    // Observar elementos que queremos animar
    document.querySelectorAll('.document-category, .location-detail').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Inicializar animaciones cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Pequeño delay para asegurar que todo esté cargado
    setTimeout(animateOnScroll, 100);
});

// FUNCIONES PARA PERSONALIZACIÓN FÁCIL
// Cambiar colores del tema
function changeThemeColors(primaryColor, secondaryColor) {
    const root = document.documentElement;
    root.style.setProperty('--color-primary', primaryColor);
    root.style.setProperty('--color-secondary', secondaryColor);
}

// Ejemplo de uso:
// changeThemeColors('#e74c3c', '#f39c12'); // Rojo y naranja
// changeThemeColors('#3498db', '#2ecc71'); // Azul y verde

// Cambiar el mapa embebido
function updateMap(newMapSrc) {
    const mapIframe = document.querySelector('.map-container iframe');
    if (mapIframe) {
        mapIframe.src = newMapSrc;
    }
}

// MANEJO DE ERRORES Y LOGGING
// Función para manejar errores de carga de imágenes
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('error', function() {
            // Imagen de respaldo si falla la carga
            this.src = 'https://via.placeholder.com/800x500/ff7e5f/ffffff?text=Imagen+No+Disponible';
            this.alt = 'Imagen no disponible';
        });
    });
});

// CONFIGURACIÓN AVANZADA DEL CAROUSEL
// Agregar soporte para navegación con teclado
document.addEventListener('keydown', function(e) {
    // Solo funciona si el carousel está visible
    const imagenesSection = document.getElementById('imagenes');
    if (imagenesSection && imagenesSection.classList.contains('active')) {
        if (e.key === 'ArrowLeft') {
            changeSlide(-1);
        } else if (e.key === 'ArrowRight') {
            changeSlide(1);
        }
    }
});

// Agregar soporte para gestos táctiles (swipe)
let touchStartX = 0;
let touchEndX = 0;

document.querySelector('.carousel').addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
});

document.querySelector('.carousel').addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50; // Mínimo de píxeles para considerar swipe
    
    if (touchEndX < touchStartX - swipeThreshold) {
        // Swipe hacia la izquierda - siguiente imagen
        changeSlide(1);
    }
    
    if (touchEndX > touchStartX + swipeThreshold) {
        // Swipe hacia la derecha - imagen anterior
        changeSlide(-1);
    }
}

// PERFORMANCE Y OPTIMIZACIONES
// Lazy loading para imágenes (si se agregan más)
function lazyLoadImages() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ACCESIBILIDAD
// Mejorar la navegación con teclado
document.addEventListener('DOMContentLoaded', function() {
    // Agregar atributos de accesibilidad
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach((link, index) => {
        link.setAttribute('tabindex', '0');
        link.setAttribute('role', 'button');
        link.setAttribute('aria-label', `Navegar a sección ${link.textContent.trim()}`);
    });

    // Manejar navegación con Enter en los enlaces
    navLinks.forEach(link => {
        link.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                this.click();
            }
        });
    });
});

// FUNCIÓN DE INICIALIZACIÓN PRINCIPAL
function initializeWebsite() {
    console.log('Sitio web del apartamento inicializado correctamente');
    
    // Verificar que todos los elementos estén presentes
    const requiredElements = [
        '#sidebar',
        '#mainContent',
        '.carousel',
        '#contactForm'
    ];
    
    requiredElements.forEach(selector => {
        if (!document.querySelector(selector)) {
            console.error(`Elemento requerido no encontrado: ${selector}`);
        }
    });
}