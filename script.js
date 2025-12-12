// =====================================================
// NAVIGATION AND MENU FUNCTIONALITY
// =====================================================

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// =====================================================
// ACTIVE LINK HIGHLIGHTING
// =====================================================

function setActiveLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Set active link on page load
document.addEventListener('DOMContentLoaded', setActiveLink);

// =====================================================
// AUDIO PLAYBACK
// =====================================================

function playAudio(letter) {
    // Using Web Speech API for text-to-speech
    const utterance = new SpeechSynthesisUtterance(letter);
    utterance.rate = 0.8;
    utterance.pitch = 1;
    utterance.volume = 1;
    speechSynthesis.speak(utterance);
}

// =====================================================
// VIDEO PLAYBACK
// =====================================================

function playVideo(word) {
    // Create a modal or message indicating video would play
    alert(`Video tutorial for "${word}" would play here.\n\nIn a production environment, this would link to actual ASL video demonstrations.`);
}

// =====================================================
// SMOOTH SCROLL
// =====================================================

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

// =====================================================
// SCROLL ANIMATIONS
// =====================================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe feature cards and alphabet cards
document.querySelectorAll('.feature-card, .alphabet-card, .number-card, .word-card').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// =====================================================
// KEYBOARD ACCESSIBILITY
// =====================================================

// Add keyboard support for buttons
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        if (document.activeElement.classList.contains('btn') || 
            document.activeElement.classList.contains('answer-btn')) {
            document.activeElement.click();
        }
    }
});

// =====================================================
// FOCUS MANAGEMENT
// =====================================================

// Ensure focus is visible
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// =====================================================
// LOCAL STORAGE UTILITIES
// =====================================================

const Storage = {
    saveProgress: (section, data) => {
        localStorage.setItem(`sign-language-${section}`, JSON.stringify(data));
    },
    
    getProgress: (section) => {
        const data = localStorage.getItem(`sign-language-${section}`);
        return data ? JSON.parse(data) : null;
    },
    
    clearProgress: () => {
        localStorage.clear();
    }
};

// =====================================================
// PRINT FUNCTIONALITY
// =====================================================

function printContent() {
    window.print();
}

// =====================================================
// SEARCH FUNCTIONALITY (if needed)
// =====================================================

function searchContent(query) {
    const cards = document.querySelectorAll('.alphabet-card, .number-card, .word-card');
    let results = [];
    
    cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        if (text.includes(query.toLowerCase())) {
            results.push(card);
        }
    });
    
    return results;
}

// =====================================================
// SHARING FUNCTIONALITY
// =====================================================

function shareContent(title) {
    if (navigator.share) {
        navigator.share({
            title: 'Sign Language Hub',
            text: `Check out this ${title} on Sign Language Hub!`,
            url: window.location.href
        });
    } else {
        alert('Share functionality not supported on this browser.');
    }
}

// =====================================================
// ERROR HANDLING
// =====================================================

window.addEventListener('error', (event) => {
    console.error('Error occurred:', event.error);
});

// =====================================================
// PAGE LOAD INDICATOR
// =====================================================

window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// =====================================================
// PERFORMANCE OPTIMIZATION
// =====================================================

// Lazy load images if supported
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// =====================================================
// ACCESSIBILITY FEATURES
// =====================================================

// Skip to main content link
const skipLink = document.createElement('a');
skipLink.href = '#quiz-container, .features, .alphabet-grid';
skipLink.textContent = 'Skip to main content';
skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 0;
    background: var(--primary-color);
    color: white;
    padding: 8px;
    z-index: 100;
`;

skipLink.addEventListener('focus', () => {
    skipLink.style.top = '0';
});

skipLink.addEventListener('blur', () => {
    skipLink.style.top = '-40px';
});

document.body.insertBefore(skipLink, document.body.firstChild);

// =====================================================
// DARK MODE SUPPORT (Optional)
// =====================================================

function toggleDarkMode() {
    document.documentElement.setAttribute('data-theme', 
        document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'
    );
    localStorage.setItem('theme', document.documentElement.getAttribute('data-theme'));
}

// Check for preferred color scheme
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.documentElement.setAttribute('data-theme', 'dark');
}

// Restore theme from localStorage
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
}

console.log('Sign Language Hub - Initialized successfully');
