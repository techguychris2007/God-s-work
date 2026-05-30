// ===========================
// DEVOTIONAL DATA
// ===========================
const devotionals = [
    {
        id: 1,
        title: "Faith in Action",
        verse: "James 2:26 - As the body without the spirit is dead, so faith without deeds is dead.",
        reflection: "Faith is not just a belief, but a way of living. When we trust in God, our actions should reflect that trust. Today, find one way to demonstrate your faith through your actions.",
        prayer: "Lord, help me to not just believe in you, but to live out my faith through my actions. Guide me to serve others and honor you with everything I do. Amen."
    },
    {
        id: 2,
        title: "God's Faithfulness",
        verse: "Lamentations 3:22-23 - Because of the Lord's great love we are not consumed, for his compassions never fail. They are new every morning; great is your faithfulness.",
        reflection: "God's faithfulness never wavers. Every morning brings new mercies and renewed opportunities to trust Him. Even in our darkest moments, His love remains constant.",
        prayer: "Thank you, Father, for your unwavering faithfulness. In moments of doubt, remind me of your constant presence and endless love. Help me rise each day with renewed faith. Amen."
    },
    {
        id: 3,
        title: "Love Your Neighbor",
        verse: "Matthew 22:39 - And the second is like it: 'Love your neighbor as yourself.'",
        reflection: "Love is not just a feeling—it's a choice we make every day. Our neighbors include family, friends, coworkers, and even strangers. How can you show love today?",
        prayer: "Jesus, teach me to love as you loved. Remove any barriers in my heart that prevent me from loving others. Help me see your image in every person I meet. Amen."
    },
    {
        id: 4,
        title: "Strength in Weakness",
        verse: "2 Corinthians 12:9 - But he said to me, 'My grace is sufficient for you, for my power is made perfect in weakness.'",
        reflection: "Our weaknesses are not failures but opportunities for God to show His strength. When we acknowledge our limitations, we open ourselves to God's unlimited power.",
        prayer: "God, help me to embrace my weaknesses and trust in your strength. When I feel inadequate, remind me that you are more than enough. Use my weaknesses to display your glory. Amen."
    },
    {
        id: 5,
        title: "The Power of Prayer",
        verse: "Philippians 4:6 - Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.",
        reflection: "Prayer is our direct line to God. Rather than worrying, we can bring our concerns to Him with confidence that He hears and cares about every detail of our lives.",
        prayer: "Almighty God, I come before you with gratitude for the gift of prayer. Help me to bring my worries and concerns to you instead of carrying them alone. Grant me peace as I trust you. Amen."
    }
];

// ===========================
// QUIZ DATA
// ===========================
const quizQuestions = [
    {
        id: 1,
        question: "Who wrote most of the Psalms?",
        options: ["Abraham", "King David", "Solomon", "Moses"],
        correct: 1,
        explanation: "King David wrote many of the Psalms, which are songs and prayers expressing various emotions and circumstances."
    },
    {
        id: 2,
        question: "How many books are in the New Testament?",
        options: ["27", "39", "66", "73"],
        correct: 0,
        explanation: "There are 27 books in the New Testament, consisting of 4 Gospels, Acts, Paul's letters, and other epistles."
    },
    {
        id: 3,
        question: "Who was the first pope of the Catholic Church according to tradition?",
        options: ["Peter", "Paul", "John", "James"],
        correct: 0,
        explanation: "Peter is considered the first pope, as Jesus said 'Upon this rock I will build my church.'"
    },
    {
        id: 4,
        question: "In which city was Jesus born?",
        options: ["Jerusalem", "Nazareth", "Bethlehem", "Capernaum"],
        correct: 2,
        explanation: "Jesus was born in Bethlehem, fulfilling Old Testament prophecies about the Messiah's birthplace."
    },
    {
        id: 5,
        question: "What is the shortest book in the Bible?",
        options: ["3 John", "Philemon", "Obadiah", "Jonah"],
        correct: 0,
        explanation: "3 John is the shortest book in the Bible, containing only 14 verses."
    },
    {
        id: 6,
        question: "How many disciples did Jesus have?",
        options: ["10", "12", "14", "15"],
        correct: 1,
        explanation: "Jesus had 12 disciples, with Judas later being replaced by Matthias."
    },
    {
        id: 7,
        question: "What is the fruit of the Spirit according to Galatians?",
        options: ["Love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control", 
                   "Strength, courage, wisdom, understanding, fear of God",
                   "Faith, hope, salvation",
                   "Grace, mercy, truth, righteousness"],
        correct: 0,
        explanation: "Galatians 5:22-23 lists the fruit of the Spirit as nine virtues that believers should cultivate."
    },
    {
        id: 8,
        question: "Who betrayed Jesus for thirty pieces of silver?",
        options: ["Peter", "James", "Judas", "Thomas"],
        correct: 2,
        explanation: "Judas Iscariot betrayed Jesus to the authorities for thirty pieces of silver."
    }
];

// ===========================
// DARK MODE TOGGLE
// ===========================
function initDarkMode() {
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    if (!darkModeToggle) return;

    // Check for saved dark mode preference
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isNowDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isNowDark);
        
        darkModeToggle.innerHTML = isNowDark 
            ? '<i class="fas fa-sun"></i>' 
            : '<i class="fas fa-moon"></i>';
    });
}

// ===========================
// FORM VALIDATION
// ===========================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^\d{10}$|^[0-9\-\(\) ]{10,}$/;
    return re.test(phone.replace(/[\s\-\(\)]/g, ''));
}

function validateForm(formElement) {
    let isValid = true;
    const inputs = formElement.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], textarea');
    
    inputs.forEach(input => {
        let valid = true;

        if (input.type === 'email' && input.value.trim()) {
            valid = validateEmail(input.value);
        } else if (input.type === 'tel' && input.value.trim()) {
            valid = validatePhone(input.value);
        } else if (input.hasAttribute('required') && !input.value.trim()) {
            valid = false;
        }

        if (valid) {
            input.classList.remove('invalid');
            input.classList.add('valid');
            const errorElement = input.parentElement.querySelector('.form-error');
            if (errorElement) errorElement.classList.remove('show');
        } else {
            input.classList.remove('valid');
            input.classList.add('invalid');
            const errorElement = input.parentElement.querySelector('.form-error');
            if (errorElement) errorElement.classList.add('show');
            isValid = false;
        }
    });

    return isValid;
}

// ===========================
// CONFETTI EFFECT
// ===========================
function createConfetti() {
    const confettiCount = 50;
    const colors = ['#1e40af', '#dc2626', '#f59e0b', '#10b981', '#60a5fa'];

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.delay = Math.random() * 0.3 + 's';
        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 2300);
    }
}

// ===========================
// SUCCESS POPUP
// ===========================
function showSuccessPopup(message) {
    const popup = document.createElement('div');
    popup.classList.add('success-popup');
    popup.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    document.body.appendChild(popup);

    setTimeout(() => popup.remove(), 3500);
}

// ===========================
// TYPEWRITER EFFECT
// ===========================
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ===========================
// PARALLAX SCROLLING
// ===========================
function initParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    if (parallaxElements.length === 0) return;

    window.addEventListener('scroll', () => {
        parallaxElements.forEach(element => {
            const speed = element.getAttribute('data-parallax') || 0.5;
            const yPos = window.scrollY * speed;
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// ===========================
// NOTIFICATION BADGE
// ===========================
function initNotificationBadge() {
    const badge = document.querySelector('.notification-badge');
    if (!badge) return;

    // Update badge count from localStorage
    const unreadCount = localStorage.getItem('unreadNotifications') || 0;
    if (unreadCount > 0) {
        badge.textContent = unreadCount > 9 ? '9+' : unreadCount;
    }
}

function addNotification() {
    let count = parseInt(localStorage.getItem('unreadNotifications') || '0');
    count++;
    localStorage.setItem('unreadNotifications', count);
    initNotificationBadge();
}

// ===========================
// SMOOTH SCROLL PERFORMANCE OPTIMIZATION
// ===========================
let scrollTimeout;
function onScroll() {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }
    scrollTimeout = window.requestAnimationFrame(() => {
        // Scroll-based operations here
        initScrollAnimations();
    });
}

// ===========================
// MOBILE NAVIGATION
// ===========================
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Close menu when a link is clicked
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }
}

// ===========================
// DAILY DEVOTIONAL
// ===========================
function loadDailyDevotional() {
    const devContent = document.getElementById('devotional-content');
    if (!devContent) return;

    // Get today's devotional based on the date
    const today = new Date().getDate();
    const devotional = devotionals[(today - 1) % devotionals.length];

    document.getElementById('dev-title').textContent = devotional.title;
    document.getElementById('dev-verse').textContent = devotional.verse;
    document.getElementById('dev-reflection').textContent = devotional.reflection;
    document.getElementById('dev-prayer').textContent = devotional.prayer;
}

function getDevotionalByDate(dateStr) {
    const date = new Date(dateStr);
    const index = (date.getDate() - 1) % devotionals.length;
    return devotionals[index];
}

// ===========================
// ATTENDANCE QR CODE
// ===========================
function generateAttendanceQRCode() {
    const qrContainer = document.getElementById('qr-code-container');
    if (!qrContainer) return;

    // This would normally use QRCode.js library
    // For now, we'll show a placeholder
    const timestamp = new Date().toISOString();
    const attendanceData = `CHURCH_ATTENDANCE|House of Kingdom Family Church|${timestamp}`;

    // Store for potential use
    localStorage.setItem('attendanceData', attendanceData);

    // Show message
    const message = document.createElement('p');
    message.textContent = 'QR Code attendance feature initialized. Scan QR code to check in.';
    message.className = 'success-message';
    qrContainer.appendChild(message);
}

// ===========================
// PRAYER REQUESTS
// ===========================
function submitPrayerRequest() {
    const form = document.getElementById('prayer-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validate form
        if (!validateForm(form)) {
            showSuccessPopup('❌ Please fix the errors above');
            return;
        }

        const name = document.getElementById('prayer-name').value;
        const email = document.getElementById('prayer-email').value;
        const request = document.getElementById('prayer-request').value;
        const isPublic = document.getElementById('prayer-public')?.checked;

        if (!name || !request) {
            alert('Please fill in your name and prayer request.');
            return;
        }

        // Store prayer request
        const prayerRequest = {
            id: Date.now(),
            name: isPublic ? name : 'Anonymous',
            request: request,
            date: new Date().toLocaleDateString(),
            public: isPublic
        };

        let requests = JSON.parse(localStorage.getItem('prayerRequests') || '[]');
        requests.unshift(prayerRequest);
        localStorage.setItem('prayerRequests', JSON.stringify(requests));

        // Show success with animation
        createConfetti();
        showSuccessPopup('✨ Prayer request submitted successfully!');
        addNotification();

        // Reset form
        form.reset();
        form.querySelectorAll('input, textarea').forEach(el => {
            el.classList.remove('valid', 'invalid');
        });

        // Update display
        displayPrayerRequests();
    });
}

function displayPrayerRequests() {
    const requestsList = document.getElementById('prayer-requests-list');
    if (!requestsList) return;

    const requests = JSON.parse(localStorage.getItem('prayerRequests') || '[]');

    if (requests.length === 0) {
        requestsList.innerHTML = '<p>No prayer requests yet. Be the first to share one!</p>';
        return;
    }

    requestsList.innerHTML = requests.map(req => `
        <div class="prayer-request-item">
            <h4>${req.name}</h4>
            <p>${req.request}</p>
            <small>${req.date}</small>
        </div>
    `).join('');
}

// ===========================
// QUIZ FUNCTIONALITY
// ===========================
let currentQuestionIndex = 0;
let userScore = 0;
let userAnswers = [];

function initQuiz() {
    const quizContainer = document.getElementById('quiz-container');
    if (!quizContainer) return;

    currentQuestionIndex = 0;
    userScore = 0;
    userAnswers = [];
    displayQuestion();
}

function displayQuestion() {
    const quizContainer = document.getElementById('quiz-container');
    const question = quizQuestions[currentQuestionIndex];

    let html = `
        <div class="quiz-question">
            <div class="question-number">Question ${currentQuestionIndex + 1} of ${quizQuestions.length}</div>
            <h3>${question.question}</h3>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%"></div>
            </div>
    `;

    question.options.forEach((option, index) => {
        html += `
            <label class="quiz-option">
                <input type="radio" name="answer" value="${index}">
                <span>${option}</span>
            </label>
        `;
    });

    html += `
        <div class="quiz-buttons">
            ${currentQuestionIndex > 0 ? '<button class="btn btn-secondary" onclick="previousQuestion()">Previous</button>' : ''}
            ${currentQuestionIndex < quizQuestions.length - 1 
                ? '<button class="btn btn-primary" onclick="nextQuestion()">Next</button>' 
                : '<button class="btn btn-primary" onclick="submitQuiz()">Submit Quiz</button>'}
        </div>
        </div>
    `;

    quizContainer.innerHTML = html;
}

function nextQuestion() {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (!selected) {
        alert('Please select an answer before proceeding.');
        return;
    }

    userAnswers[currentQuestionIndex] = parseInt(selected.value);

    if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
        document.getElementById('quiz-container').scrollIntoView({ behavior: 'smooth' });
    }
}

function previousQuestion() {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (selected) {
        userAnswers[currentQuestionIndex] = parseInt(selected.value);
    }

    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();

        // Re-check the previous answer if it exists
        if (userAnswers[currentQuestionIndex] !== undefined) {
            setTimeout(() => {
                document.querySelector(`input[value="${userAnswers[currentQuestionIndex]}"]`).checked = true;
            }, 0);
        }

        document.getElementById('quiz-container').scrollIntoView({ behavior: 'smooth' });
    }
}

function submitQuiz() {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (!selected) {
        alert('Please select an answer for the final question.');
        return;
    }

    userAnswers[currentQuestionIndex] = parseInt(selected.value);

    // Calculate score
    userScore = userAnswers.reduce((score, answer, index) => {
        return score + (answer === quizQuestions[index].correct ? 1 : 0);
    }, 0);

    displayResults();
}

function displayResults() {
    const quizContainer = document.getElementById('quiz-container');
    const percentage = Math.round((userScore / quizQuestions.length) * 100);

    let resultMessage = '';
    if (percentage === 100) resultMessage = 'Perfect! You\'re a Bible Master! 🌟';
    else if (percentage >= 80) resultMessage = 'Excellent! Great job! 👏';
    else if (percentage >= 60) resultMessage = 'Good effort! You\'re learning! 📚';
    else resultMessage = 'Keep studying! Use this as a learning opportunity. 💪';

    let html = `
        <div class="quiz-results">
            <h2>Quiz Complete!</h2>
            <div class="score-display">
                <div class="score-circle">${userScore}/${quizQuestions.length}</div>
                <p class="score-percentage">${percentage}%</p>
            </div>
            <p class="result-message">${resultMessage}</p>
            <div class="detailed-results">
    `;

    userAnswers.forEach((answer, index) => {
        const question = quizQuestions[index];
        const isCorrect = answer === question.correct;
        html += `
            <div class="result-item ${isCorrect ? 'correct' : 'incorrect'}">
                <h4>Question ${index + 1}: ${isCorrect ? '✓' : '✗'}</h4>
                <p><strong>${question.question}</strong></p>
                <p>Your answer: ${question.options[answer]}</p>
                ${!isCorrect ? `<p>Correct answer: ${question.options[question.correct]}</p>` : ''}
                <p><em>${question.explanation}</em></p>
            </div>
        `;
    });

    html += `
            </div>
            <div class="result-buttons">
                <button class="btn btn-primary" onclick="initQuiz()">Retake Quiz</button>
                <a href="index.html" class="btn btn-secondary">Back to Home</a>
            </div>
        </div>
    `;

    quizContainer.innerHTML = html;

    // Save score to local storage
    let scores = JSON.parse(localStorage.getItem('quizScores') || '[]');
    scores.push({
        date: new Date().toLocaleDateString(),
        score: userScore,
        total: quizQuestions.length,
        percentage: percentage
    });
    localStorage.setItem('quizScores', JSON.stringify(scores.slice(-10))); // Keep last 10 scores
}

// ===========================
// CONTACT FORM
// ===========================
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validate form
        if (!validateForm(contactForm)) {
            showSuccessPopup('❌ Please fix the errors above');
            return;
        }

        const name = document.getElementById('contact-name').value;
        const email = document.getElementById('contact-email').value;
        const phone = document.getElementById('contact-phone').value;
        const subject = document.getElementById('contact-subject').value;
        const message = document.getElementById('contact-message').value;

        if (!name || !email || !subject || !message) {
            alert('Please fill in all required fields.');
            return;
        }

        // Store contact message
        const contactMessage = {
            id: Date.now(),
            name,
            email,
            phone,
            subject,
            message,
            date: new Date().toLocaleString()
        };

        let messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
        messages.unshift(contactMessage);
        localStorage.setItem('contactMessages', JSON.stringify(messages));

        // Show success with animation
        createConfetti();
        showSuccessPopup('📧 Message sent successfully! We\'ll be in touch soon.');
        addNotification();

        // Reset form
        contactForm.reset();
        contactForm.querySelectorAll('input, textarea, select').forEach(el => {
            el.classList.remove('valid', 'invalid');
        });
    });
}

// ===========================
// GIVING/DONATION FORM
// ===========================
function initGivingForm() {
    const givingForm = document.getElementById('giving-form');
    if (!givingForm) return;

    givingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validate form
        if (!validateForm(givingForm)) {
            showSuccessPopup('❌ Please fix the errors above');
            return;
        }

        const name = document.getElementById('giving-name').value;
        const email = document.getElementById('giving-email').value;
        const amount = document.getElementById('giving-amount').value;
        const purpose = document.getElementById('giving-purpose').value;

        if (!name || !email || !amount) {
            alert('Please fill in all required fields.');
            return;
        }

        // Store giving record
        const giving = {
            id: Date.now(),
            name,
            email,
            amount,
            purpose,
            date: new Date().toLocaleString(),
            status: 'pending'
        };

        let givings = JSON.parse(localStorage.getItem('givings') || '[]');
        givings.unshift(giving);
        localStorage.setItem('givings', JSON.stringify(givings));

        // Show success with animation
        createConfetti();
        showSuccessPopup(`💝 Thank you for donating $${amount}! God bless you.`);
        addNotification();

        // Reset form
        givingForm.reset();
        givingForm.querySelectorAll('input, select').forEach(el => {
            el.classList.remove('valid', 'invalid');
        });
    });
}

// ===========================
// SCROLL ANIMATIONS
// ===========================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with scroll-animate class
    document.querySelectorAll('.scroll-animate').forEach(el => {
        observer.observe(el);
    });
}

// ===========================
// ANIMATED COUNTER
// ===========================
function animateCounter(element, target, duration = 1500) {
    let current = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

function initStatistics() {
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasAnimated = false;

    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
            statNumbers.forEach(el => {
                const target = parseInt(el.getAttribute('data-target')) || 0;
                animateCounter(el, target);
            });
            hasAnimated = true;
            observer.unobserve(entries[0].target);
        }
    });

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        observer.observe(statsSection);
    }
}

// ===========================
// CAROUSEL FUNCTIONALITY
// ===========================
let currentSlideIndex = 0;

function showSlide(n) {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');

    if (!slides.length) return;

    if (n >= slides.length) currentSlideIndex = 0;
    if (n < 0) currentSlideIndex = slides.length - 1;

    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    if (slides[currentSlideIndex]) {
        slides[currentSlideIndex].classList.add('active');
    }
    if (dots[currentSlideIndex]) {
        dots[currentSlideIndex].classList.add('active');
    }
}

function nextSlide() {
    showSlide(++currentSlideIndex);
}

function prevSlide() {
    showSlide(--currentSlideIndex);
}

function goToSlide(n) {
    showSlide(currentSlideIndex = n);
}

function initCarousel() {
    const carouselContainer = document.querySelector('.carousel-container');
    if (!carouselContainer) return;

    // Auto-advance carousel every 5 seconds
    setInterval(() => {
        nextSlide();
    }, 5000);

    // Setup dot click handlers
    document.querySelectorAll('.dot').forEach((dot, index) => {
        dot.addEventListener('click', () => goToSlide(index));
    });

    // Setup navigation buttons
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');

    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);

    // Show initial slide
    showSlide(0);
}

// ===========================
// MODAL FUNCTIONALITY
// ===========================
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

function initModals() {
    // Close modal when clicking the close button
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal');
            if (modal) {
                closeModal(modal.id);
            }
        });
    });

    // Close modal when clicking outside of it
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal.id);
            }
        });
    });

    // Prevent closing when clicking inside modal content
    document.querySelectorAll('.modal-content').forEach(content => {
        content.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    });
}

// ===========================
// SCROLL PROGRESS BAR
// ===========================
function initScrollProgressBar() {
    const progressBar = document.querySelector('.scroll-progress');
    if (!progressBar) return;

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

// ===========================
// FLOATING ACTION BUTTON
// ===========================
function initFAB() {
    const fab = document.querySelector('.fab');
    if (!fab) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            fab.classList.add('show');
        } else {
            fab.classList.remove('show');
        }
    });

    fab.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ===========================
// SMOOTH PAGE TRANSITIONS
// ===========================
function addPageTransitions() {
    document.querySelectorAll('a:not([href^="#"]):not([href^="http"])').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && !href.startsWith('javascript:')) {
                e.preventDefault();
                document.body.style.opacity = '0.8';
                setTimeout(() => {
                    window.location.href = href;
                }, 200);
            }
        });
    });

    // Fade in on page load
    window.addEventListener('load', () => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    });
}

// ===========================
// ACTIVE NAV LINK
// ===========================
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ===========================
// INITIALIZE ON PAGE LOAD
// ===========================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize core features
    initDarkMode();
    initMobileMenu();
    loadDailyDevotional();
    initContactForm();
    initGivingForm();
    submitPrayerRequest();
    displayPrayerRequests();
    setActiveNavLink();
    initNotificationBadge();

    // Typewriter effect for hero title
    const typewriterElement = document.querySelector('.typewriter-text');
    if (typewriterElement) {
        const text = typewriterElement.textContent;
        typewriterElement.textContent = '';
        typewriterElement.classList.add('typewriter');
        typeWriter(typewriterElement, text, 50);
    }

    // Initialize modern interactive features
    initScrollAnimations();
    initStatistics();
    initCarousel();
    initModals();
    initScrollProgressBar();
    initFAB();
    addPageTransitions();

    // Initialize quiz if on quiz page
    if (document.getElementById('quiz-container')) {
        initQuiz();
    }

    // Initialize attendance if on attendance page
    if (document.getElementById('qr-code-container')) {
        generateAttendanceQRCode();
    }

    // Add smooth scrolling for all internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Add real-time form validation
    document.querySelectorAll('input, textarea, select').forEach(input => {
        input.addEventListener('blur', () => {
            const form = input.closest('form');
            if (form) validateForm(form);
        });
        
        input.addEventListener('input', () => {
            if (input.classList.contains('invalid')) {
                const form = input.closest('form');
                if (form) validateForm(form);
            }
        });
    });

    // Optimize scroll performance
    window.addEventListener('scroll', onScroll);
});

// Export for use in other files
window.initQuiz = initQuiz;
window.nextQuestion = nextQuestion;
window.previousQuestion = previousQuestion;
window.submitQuiz = submitQuiz;
window.openModal = openModal;
window.closeModal = closeModal;
window.nextSlide = nextSlide;
window.prevSlide = prevSlide;
window.goToSlide = goToSlide;
window.createConfetti = createConfetti;
window.showSuccessPopup = showSuccessPopup;
window.validateForm = validateForm;
