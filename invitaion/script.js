// Opening Screen Animation
window.addEventListener('load', function() {
    const openingScreen = document.getElementById('openingScreen');
    const mainContent = document.getElementById('mainContent');
    
    // Hide opening screen after 3 seconds
    setTimeout(() => {
        openingScreen.classList.add('hidden');
        mainContent.style.opacity = '1';
    }, 3000);
});

// Animate Story Stages on Scroll
const storyStages = document.querySelectorAll('.story-stage');
let currentStage = 0;

function animateStages() {
    storyStages.forEach((stage, index) => {
        const stageTop = stage.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        // Trigger animation when stage is 70% visible
        if (stageTop < windowHeight * 0.7 && stageTop > -windowHeight * 0.3) {
            stage.classList.add('visible');
            
            // Add sequential animation delay
            stage.style.transitionDelay = `${index * 0.2}s`;
        }
    });
}

// Initial check and scroll listener
window.addEventListener('scroll', animateStages);
window.addEventListener('load', animateStages);

// Enhanced Character Animations
function addCharacterAnimations() {
    const characters = document.querySelectorAll('.character');
    
    characters.forEach((char, index) => {
        // Add entrance animation
        char.style.animation = `slideIn 1s ease ${index * 0.2}s backwards`;
        
        // Add hover effect
        char.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        char.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// Add CSS for slide-in animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(-50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
`;
document.head.appendChild(style);

// Animate Love Story Timeline
function animateLoveStory() {
    const stages = document.querySelectorAll('.story-stage');
    
    stages.forEach((stage, index) => {
        // Create a timeline effect
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Animate characters within this stage
                    const characters = entry.target.querySelectorAll('.character');
                    characters.forEach((char, charIndex) => {
                        setTimeout(() => {
                            char.style.animation = `float 3s ease-in-out infinite, slideIn 0.8s ease`;
                        }, charIndex * 200);
                    });
                }
            });
        }, {
            threshold: 0.3
        });
        
        observer.observe(stage);
    });
}

// Smooth Scroll Behavior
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

// Parallax Effect for Welcome Section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const welcomeSection = document.querySelector('.welcome-section');
    
    if (welcomeSection) {
        welcomeSection.style.transform = `translateY(${scrolled * 0.5}px)`;
        welcomeSection.style.opacity = 1 - scrolled / 500;
    }
});

// Add Sparkle Effect to Rings
function addSparkleEffect() {
    const rings = document.querySelectorAll('.ring');
    
    rings.forEach(ring => {
        setInterval(() => {
            const sparkle = document.createElement('div');
            sparkle.style.position = 'absolute';
            sparkle.style.width = '4px';
            sparkle.style.height = '4px';
            sparkle.style.background = '#ffd700';
            sparkle.style.borderRadius = '50%';
            sparkle.style.left = '50%';
            sparkle.style.top = '50%';
            sparkle.style.transform = 'translate(-50%, -50%)';
            sparkle.style.animation = 'sparkleOut 1s ease-out forwards';
            ring.appendChild(sparkle);
            
            setTimeout(() => sparkle.remove(), 1000);
        }, 2000);
    });
}

// Add sparkle animation
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkleOut {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) scale(2) translateY(-20px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(sparkleStyle);

// Enhanced Love Animation for Couple
function enhanceCoupleAnimation() {
    const coupleStages = document.querySelectorAll('.couple-dating, .couple-engaged');
    
    coupleStages.forEach(coupleStage => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const characters = entry.target.querySelectorAll('.character');
                    
                    // Synchronize character movements
                    characters.forEach((char, index) => {
                        char.style.animation = `loveSway 3s ease-in-out infinite ${index * 0.3}s, float 3s ease-in-out infinite`;
                        
                        // Add pulsing effect
                        setInterval(() => {
                            char.style.transform = 'scale(1.05)';
                            setTimeout(() => {
                                char.style.transform = 'scale(1)';
                            }, 300);
                        }, 2000);
                    });
                    
                    // Create floating hearts between couple
                    createLoveHearts(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(coupleStage);
    });
}

// Create floating hearts between couple
function createLoveHearts(container) {
    const heartsContainer = container.querySelector('.love-hearts');
    if (!heartsContainer) return;
    
    // Continuous heart animation
    setInterval(() => {
        const hearts = heartsContainer.querySelectorAll('.love-heart');
        hearts.forEach((heart, index) => {
            setTimeout(() => {
                heart.style.animation = 'heartFloat 2s ease-in-out infinite';
            }, index * 300);
        });
    }, 2000);
    
    // Add extra floating hearts
    setInterval(() => {
        const extraHeart = document.createElement('div');
        extraHeart.innerHTML = ['💕', '❤️', '💖', '💗'][Math.floor(Math.random() * 4)];
        extraHeart.style.position = 'absolute';
        extraHeart.style.left = '50%';
        extraHeart.style.top = '50%';
        extraHeart.style.transform = 'translate(-50%, -50%)';
        extraHeart.style.fontSize = '15px';
        extraHeart.style.color = '#ff6b9d';
        extraHeart.style.pointerEvents = 'none';
        extraHeart.style.animation = 'heartFloatUp 3s ease-out forwards';
        extraHeart.style.zIndex = '10';
        
        container.querySelector('.characters').appendChild(extraHeart);
        
        setTimeout(() => extraHeart.remove(), 3000);
    }, 1500);
}

// Add heart float up animation
const heartFloatUpStyle = document.createElement('style');
heartFloatUpStyle.textContent += `
    @keyframes heartFloatUp {
        0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
        }
        50% {
            opacity: 1;
            transform: translate(-50%, -80px) scale(1.2);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -120px) scale(0.8);
        }
    }
`;
document.head.appendChild(heartFloatUpStyle);

// Add romantic connection animation
function addRomanticConnection() {
    const coupleStages = document.querySelectorAll('.couple-dating, .couple-engaged');
    
    coupleStages.forEach(coupleStage => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const characters = entry.target.querySelectorAll('.character');
                    
                    // Create pulsing connection
                    let connectionPulse = setInterval(() => {
                        characters.forEach((char, index) => {
                            char.style.boxShadow = '0 0 20px rgba(255,107,157,0.6)';
                            setTimeout(() => {
                                char.style.boxShadow = 'none';
                            }, 500);
                        });
                    }, 2000);
                    
                    // Clear interval when out of view
                    const disconnectObserver = new IntersectionObserver((entries) => {
                        entries.forEach(entry => {
                            if (!entry.isIntersecting) {
                                clearInterval(connectionPulse);
                            }
                        });
                    });
                    disconnectObserver.observe(coupleStage);
                }
            });
        }, { threshold: 0.3 });
        
        observer.observe(coupleStage);
    });
}

// Music Player Control
function initMusicPlayer() {
    const musicToggle = document.getElementById('musicToggle');
    const backgroundMusic = document.getElementById('backgroundMusic');
    
    if (!musicToggle || !backgroundMusic) return;
    
    let isPlaying = false;
    
    musicToggle.addEventListener('click', function() {
        if (isPlaying) {
            backgroundMusic.pause();
            musicToggle.classList.remove('playing');
            musicToggle.querySelector('.music-text').textContent = 'Music';
            isPlaying = false;
        } else {
            // Try to play music
            backgroundMusic.play().then(() => {
                musicToggle.classList.add('playing');
                musicToggle.querySelector('.music-text').textContent = 'Playing';
                isPlaying = true;
            }).catch(error => {
                console.log('Audio play failed:', error);
                alert('Please click anywhere on the page first to enable music, or add your own music file.');
            });
        }
    });
    
    // Auto-play on user interaction (after opening screen)
    document.addEventListener('click', function autoPlayOnce() {
        if (!isPlaying) {
            backgroundMusic.play().then(() => {
                musicToggle.classList.add('playing');
                musicToggle.querySelector('.music-text').textContent = 'Playing';
                isPlaying = true;
            }).catch(() => {
                // Silent fail - user can click button manually
            });
        }
        document.removeEventListener('click', autoPlayOnce);
    }, { once: true });
    
    // Handle music end (shouldn't happen with loop, but just in case)
    backgroundMusic.addEventListener('ended', function() {
        musicToggle.classList.remove('playing');
        musicToggle.querySelector('.music-text').textContent = 'Music';
        isPlaying = false;
    });
}

// Enhanced Body Movement Animations
function enhanceBodyMovements() {
    const coupleLoves = document.querySelectorAll('.couple-love');
    
    coupleLoves.forEach(couple => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Add synchronized dancing
                    const body = entry.querySelector('.character-body');
                    const arms = entry.querySelectorAll('.character-arm');
                    const face = entry.querySelector('.character-face');
                    
                    // Enhanced arm movements
                    arms.forEach((arm, index) => {
                        arm.style.animation = `armSway${index % 2 === 0 ? 'Left' : 'Right'} 2s ease-in-out infinite, armHug${index % 2 === 0 ? 'Left' : 'Right'} 3s ease-in-out infinite`;
                    });
                    
                    // Body sway
                    if (body) {
                        body.style.animation = 'bodyMove 3s ease-in-out infinite, float 3s ease-in-out infinite';
                    }
                    
                    // Animate face expressions
                    if (face) {
                        const expressions = ['😊', '😍', '🥰', '😊', '💕'];
                        let expressionIndex = 0;
                        setInterval(() => {
                            expressionIndex = (expressionIndex + 1) % expressions.length;
                            face.style.setProperty('--face-emoji', `"${expressions[expressionIndex]}"`);
                        }, 2000);
                    }
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(couple);
    });
}

// Update face expressions with JavaScript
function animateFaceExpressions() {
    const faces = document.querySelectorAll('.character-face');
    const expressions = ['😊', '😍', '🥰', '😊', '💕'];
    
    // Create a style element for dynamic face expressions
    if (!document.getElementById('face-expression-styles')) {
        const styleEl = document.createElement('style');
        styleEl.id = 'face-expression-styles';
        document.head.appendChild(styleEl);
    }
    
    faces.forEach((face, faceIndex) => {
        let expressionIndex = 0;
        const intervalId = setInterval(() => {
            expressionIndex = (expressionIndex + 1) % expressions.length;
            const emoji = expressions[expressionIndex];
            face.setAttribute('data-emoji', emoji);
            
            // Update all faces with current expression via CSS
            const styleEl = document.getElementById('face-expression-styles');
            let styleText = '';
            faces.forEach((f, idx) => {
                const currentEmoji = f.getAttribute('data-emoji') || expressions[0];
                styleText += `
                    .character-face:nth-of-type(${idx + 1})::before {
                        content: "${currentEmoji}";
                    }
                `;
            });
            styleEl.textContent = styleText;
        }, 2000 + faceIndex * 400);
    });
    
    // Initialize with first expression
    faces.forEach(face => {
        face.setAttribute('data-emoji', expressions[0]);
    });
}

// Add romantic dance sequence
function addRomanticDance() {
    const coupleStages = document.querySelectorAll('.couple-dating, .couple-engaged');
    
    coupleStages.forEach(stage => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const characters = entry.target.querySelectorAll('.couple-love');
                    
                    // Alternate dance movements
                    characters.forEach((char, index) => {
                        setTimeout(() => {
                            char.style.animation = `coupleDance 4s ease-in-out infinite ${index * 0.2}s, float 3s ease-in-out infinite`;
                        }, index * 200);
                    });
                }
            });
        }, { threshold: 0.3 });
        
        observer.observe(stage);
    });
}

// Initialize all animations
document.addEventListener('DOMContentLoaded', function() {
    animateLoveStory();
    addCharacterAnimations();
    addSparkleEffect();
    enhanceCoupleAnimation();
    addRomanticConnection();
    enhanceBodyMovements();
    addRomanticDance();
    animateFaceExpressions();
    initMusicPlayer();
    
    // Add click interaction to characters
    const characters = document.querySelectorAll('.character');
    characters.forEach(char => {
        char.addEventListener('click', function() {
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = 'float 3s ease-in-out infinite';
            }, 10);
        });
    });
});

// Add floating hearts animation
function createFloatingHearts() {
    setInterval(() => {
        const heart = document.createElement('div');
        heart.innerHTML = '❤';
        heart.style.position = 'fixed';
        heart.style.fontSize = Math.random() * 20 + 15 + 'px';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.bottom = '-50px';
        heart.style.opacity = Math.random() * 0.5 + 0.5;
        heart.style.pointerEvents = 'none';
        heart.style.animation = `floatUp ${Math.random() * 3 + 4}s ease-out forwards`;
        heart.style.zIndex = '100';
        
        document.body.appendChild(heart);
        
        setTimeout(() => heart.remove(), 7000);
    }, 2000);
}

// Add float up animation
const floatUpStyle = document.createElement('style');
floatUpStyle.textContent = `
    @keyframes floatUp {
        to {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(floatUpStyle);

// Start floating hearts after page loads
window.addEventListener('load', function() {
    setTimeout(createFloatingHearts, 4000);
});

// Add celebration confetti on date section
function addConfetti() {
    const dateBox = document.querySelector('.date-box');
    
    if (dateBox) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Create confetti effect
                    for (let i = 0; i < 50; i++) {
                        setTimeout(() => {
                            const confetti = document.createElement('div');
                            confetti.style.position = 'absolute';
                            confetti.style.width = '10px';
                            confetti.style.height = '10px';
                            confetti.style.background = ['#ff6b9d', '#4facfe', '#ffd700', '#764ba2'][Math.floor(Math.random() * 4)];
                            confetti.style.left = Math.random() * 100 + '%';
                            confetti.style.top = '0';
                            confetti.style.borderRadius = '50%';
                            confetti.style.animation = `confettiFall ${Math.random() * 2 + 2}s ease-out forwards`;
                            confetti.style.pointerEvents = 'none';
                            confetti.style.zIndex = '10';
                            dateBox.style.position = 'relative';
                            dateBox.appendChild(confetti);
                            
                            setTimeout(() => confetti.remove(), 4000);
                        }, i * 50);
                    }
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(dateBox);
    }
}

// Add confetti animation
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        to {
            transform: translateY(200px) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(confettiStyle);

// Initialize confetti
document.addEventListener('DOMContentLoaded', addConfetti);

