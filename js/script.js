/**
 * 🎯 INFRAWATCH - SCRIPT PRINCIPAL
 * 📋 Funcionalidades:
 * - Menu mobile toggle
 * - Scroll suave personalizado
 * - Animações fade-in
 * - Sistema de tema escuro
 * - Formulário de contato
 */

// 🍔 TOGGLE MENU MOBILE
document.getElementById('mobile-menu').addEventListener('click', function() {
    const mobileNav = document.getElementById('mobile-nav');
    mobileNav.classList.toggle('hidden');
});

// 🎯 SCROLL SUAVE PERSONALIZADO
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            // Fechar menu mobile se estiver aberto
            document.getElementById('mobile-nav').classList.add('hidden');
            
            // Calcular posição considerando header fixo
            const headerHeight = 70;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            
            // Animação suave personalizada
            smoothScrollTo(targetPosition, 800);
            
            // Destaque na seção alvo
            setTimeout(() => {
                target.classList.add('scroll-target');
                setTimeout(() => target.classList.remove('scroll-target'), 2000);
            }, 800);
        }
    });
});

// 🚀 FUNÇÃO SCROLL SUAVE COM EASING
function smoothScrollTo(targetPosition, duration) {
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        
        // Easing function - easeInOutCubic
        const ease = easeInOutCubic(progress);
        
        window.scrollTo(0, startPosition + (distance * ease));
        
        if (timeElapsed < duration) {
            requestAnimationFrame(animation);
        }
    }

    // 📈 FUNÇÃO EASING PERSONALIZADA
    function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    requestAnimationFrame(animation);
}

// 👀 OBSERVER PARA ANIMAÇÕES FADE-IN
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// 🎪 INICIALIZAR ANIMAÇÕES FADE-IN
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// ⏰ INICIALIZAR ANIMAÇÕES COM ATRASO
setTimeout(() => {
    document.querySelectorAll('.fade-in').forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('visible');
        }, index * 100);
    });
}, 300);

// 📧 FORMULÁRIO DE CONTATO
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    // Adicione aqui integração com backend
    alert('Mensagem enviada! Entraremos em contato em breve.');
    this.reset();
});

// 🌙 SISTEMA DE TEMA ESCURO
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIconSun = document.getElementById('theme-icon-sun');
    const themeIconMoon = document.getElementById('theme-icon-moon');
    
    // Verificar tema salvo ou preferência do sistema
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        document.documentElement.classList.add('dark');
        themeIconSun.classList.remove('hidden');
        themeIconMoon.classList.add('hidden');
    } else {
        document.documentElement.classList.remove('dark');
        themeIconSun.classList.add('hidden');
        themeIconMoon.classList.remove('hidden');
    }
    
    // Alternar tema
    themeToggle.addEventListener('click', function() {
        document.documentElement.classList.toggle('dark');
        
        if (document.documentElement.classList.contains('dark')) {
            localStorage.setItem('theme', 'dark');
            themeIconSun.classList.remove('hidden');
            themeIconMoon.classList.add('hidden');
        } else {
            localStorage.setItem('theme', 'light');
            themeIconSun.classList.add('hidden');
            themeIconMoon.classList.remove('hidden');
        }
    });
}

// 🚀 INICIALIZAR QUANDO O DOM CARREGAR
document.addEventListener('DOMContentLoaded', function() {
    initTheme();
});