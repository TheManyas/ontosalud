document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       1. MENÚ HAMBURGUESA (MÓVIL)
       ========================================= */
    const menuToggle = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        // Cerrar menú al hacer clic en un enlace
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }

    /* =========================================
       2. HEADER SCROLL (EFECTO VIDRIO)
       ========================================= */
    const header = document.getElementById('main-header');

    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    /* =========================================
       3. HERO SLIDER (SOLO EN INDEX)
       ========================================= */
    const slides = document.querySelectorAll('.slide');
    const nextBtn = document.querySelector('.next-slide');
    const prevBtn = document.querySelector('.prev-slide');

    if (slides.length > 0) {
        let currentSlide = 0;
        let slideInterval;

        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove('active'));

            if (index >= slides.length) currentSlide = 0;
            else if (index < 0) currentSlide = slides.length - 1;
            else currentSlide = index;

            slides[currentSlide].classList.add('active');
        }

        function nextSlide() { showSlide(currentSlide + 1); }
        function prevSlide() { showSlide(currentSlide - 1); }

        if (nextBtn && prevBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                resetTimer();
            });
            prevBtn.addEventListener('click', () => {
                prevSlide();
                resetTimer();
            });
        }

        // Autoplay cada 5 segundos
        function startTimer() { slideInterval = setInterval(nextSlide, 5000); }
        function resetTimer() { clearInterval(slideInterval); startTimer(); }

        startTimer();
    }

    /* =========================================
       4. ANIMACIONES SCROLL REVEAL
       ========================================= */
    const revealElements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-up');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { root: null, threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));

    /* =========================================
       5. CONTADORES (ANIMACIÓN NÚMEROS)
       ========================================= */
    const counters = document.querySelectorAll('.count-number');

    if (counters.length > 0) {
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = +counter.getAttribute('data-target');
                    const speed = 200;

                    const updateCount = () => {
                        const count = +counter.innerText;
                        const increment = target / speed;

                        if (count < target) {
                            counter.innerText = Math.ceil(count + increment);
                            setTimeout(updateCount, 20);
                        } else {
                            counter.innerText = target;
                        }
                    };
                    updateCount();
                    observer.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => counterObserver.observe(counter));
    }

    /* =========================================
       6. GALERÍA ANTES/DESPUÉS
       ========================================= */
    const baSliders = document.querySelectorAll('.ba-slider');

    if (baSliders.length > 0) {
        baSliders.forEach(slider => {
            const afterContainer = slider.querySelector('.after-image-container');
            const afterImg = afterContainer.querySelector('img');
            const handle = slider.querySelector('.slider-handle');

            // Sincronizar ancho para evitar deformación de imagen
            function syncImageWidth() {
                if(afterImg) {
                    const sliderWidth = slider.offsetWidth;
                    afterImg.style.width = `${sliderWidth}px`;
                }
            }

            window.addEventListener('resize', syncImageWidth);
            syncImageWidth(); // Ejecutar al inicio

            function moveSlider(e) {
                let rect = slider.getBoundingClientRect();
                let pageX = e.pageX || e.touches[0].pageX;
                let positionX = pageX - rect.left;
                let width = rect.width;
                let percentage = (positionX / width) * 100;

                if(percentage < 0) percentage = 0;
                if(percentage > 100) percentage = 100;

                afterContainer.style.width = percentage + '%';
                handle.style.left = percentage + '%';
            }

            // Eventos Mouse y Touch
            slider.addEventListener('mousemove', moveSlider);
            slider.addEventListener('touchmove', moveSlider, { passive: true });
        });
    }

    /* =========================================
       7. NUEVO: CLICK EN INDICADOR DE SCROLL
       ========================================= */
    const scrollIndicator = document.querySelector('.scroll-indicator');

    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            // Busca la siguiente sección y hace scroll suave hacia ella
            const nextSection = document.querySelector('section:nth-of-type(2)');
            if (nextSection) {
                nextSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

});