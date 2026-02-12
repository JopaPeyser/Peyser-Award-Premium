// Плавная прокрутка и активная навигация
document.addEventListener('DOMContentLoaded', function() {
    // Получаем все навигационные ссылки
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    // Функция для обновления активной ссылки
    function updateActiveLink() {
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    // Обработчик прокрутки
    window.addEventListener('scroll', updateActiveLink);
    
    // Обработчики кликов по навигационным ссылкам
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Обработчик для кнопки "Узнать больше"
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            const participantsSection = document.querySelector('#participants');
            if (participantsSection) {
                const offsetTop = participantsSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    }
    
    // Обработчик для кнопки "Открыть церемонию"
    const heroButton = document.querySelector('.hero-button');
    if (heroButton) {
        heroButton.addEventListener('click', function() {
            const participantsSection = document.querySelector('#participants');
            if (participantsSection) {
                const offsetTop = participantsSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    }
    
    // Изменение фона шапки при прокрутке
    const header = document.querySelector('.header');
    function updateHeaderBackground() {
        if (!header) return;

        if (window.scrollY > 50) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }
    }
    
    window.addEventListener('scroll', updateHeaderBackground);
    
    // Анимация появления элементов при прокрутке
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Наблюдаем за элементами для анимации
    const animateElements = document.querySelectorAll('.participant-card, .why-card, .history-text p');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Инициализация активной ссылки при загрузке
    updateActiveLink();
    updateHeaderBackground();
});

// Дополнительные интерактивные эффекты
document.addEventListener('DOMContentLoaded', function() {
    // Эффект печатания для заголовка
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        let index = 0;
        
        function typeWriter() {
            if (index < text.length) {
                heroTitle.textContent += text.charAt(index);
                index++;
                setTimeout(typeWriter, 50);
            }
        }
        
        setTimeout(typeWriter, 500);
    }
    
    // Параллакс эффект для кубка
    const cupPlaceholder = document.querySelector('.cup-placeholder');
    if (cupPlaceholder) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const parallax = scrolled * 0.3;
            cupPlaceholder.style.transform = `translateY(${parallax}px)`;
        });
    }
    
    // Добавляем интерактивность карточкам участников
    const participantCards = document.querySelectorAll('.participant-card');
    participantCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Интерактивность для карточек "Почему"
    const whyCards = document.querySelectorAll('.why-card');
    whyCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.why-icon');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(10deg)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.why-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
    
    // Мобильное меню (если понадобится в будущем)
    function createMobileMenu() {
        if (window.innerWidth <= 768) {
            const header = document.querySelector('.header-content');
            const nav = document.querySelector('.nav');
            
            if (!document.querySelector('.mobile-menu-toggle')) {
                const menuToggle = document.createElement('button');
                menuToggle.className = 'mobile-menu-toggle';
                menuToggle.innerHTML = '☰';
                menuToggle.style.cssText = `
                    display: block;
                    background: none;
                    border: none;
                    font-size: 24px;
                    cursor: pointer;
                    color: #FFD700;
                `;
                
                header.insertBefore(menuToggle, nav);
                
                menuToggle.addEventListener('click', function() {
                    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
                    nav.style.position = 'absolute';
                    nav.style.top = '100%';
                    nav.style.left = '0';
                    nav.style.right = '0';
                    nav.style.background = 'rgba(10,10,10,0.98)';
                    nav.style.flexDirection = 'column';
                    nav.style.padding = '20px';
                    nav.style.boxShadow = '0 5px 20px rgba(0,0,0,0.6)';
                });
            }
        }
    }
    
    // Проверяем при загрузке и изменении размера окна
    createMobileMenu();
    window.addEventListener('resize', createMobileMenu);
});

// Слайдер фото для участников
document.addEventListener('DOMContentLoaded', function() {
    const sliders = document.querySelectorAll('.photo-slider');
    
    sliders.forEach(slider => {
        const photos = slider.querySelectorAll('.participant-photo');
        const prevBtn = slider.querySelector('.slider-prev');
        const nextBtn = slider.querySelector('.slider-next');
        const dots = slider.querySelectorAll('.dot');
        let currentIndex = 0;
        
        function showPhoto(index) {
            photos.forEach((photo, i) => {
                photo.classList.toggle('active', i === index);
            });
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
            currentIndex = index;
        }
        
        function nextPhoto() {
            const newIndex = (currentIndex + 1) % photos.length;
            showPhoto(newIndex);
        }
        
        function prevPhoto() {
            const newIndex = (currentIndex - 1 + photos.length) % photos.length;
            showPhoto(newIndex);
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', prevPhoto);
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', nextPhoto);
        }
        
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => showPhoto(index));
        });
    });
});
