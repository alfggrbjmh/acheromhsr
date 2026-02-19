function updateDateTime() {
    const now = new Date();

    // Format Date: "Sat, 20 Nov"
    const dateOptions = { weekday: 'short', day: 'numeric', month: 'short' };
    const dateString = now.toLocaleDateString('en-GB', dateOptions);

    // Format Time: "17:30 PM" (Using 12-hour format generally, but reference says 17:xx usually 24h)
    // Actually reference says "17:78 PM" which is invalid time (78 mins). I will use valid time.
    // Let's stick to 24h format or 12h with AM/PM. Reference looks like "HH:MM PM".
    const timeOptions = { hour: '2-digit', minute: '2-digit', hour12: true };
    const timeString = now.toLocaleTimeString('en-US', timeOptions);

    document.getElementById('current-date').textContent = dateString;
    document.getElementById('current-time').textContent = timeString;
}

// Update immediately and then every second
updateDateTime();
setInterval(updateDateTime, 1000);

// Add some subtle parallax or hover effect for "wow" factor
document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;

    const glow1 = document.querySelector('.glow-1');
    const glow2 = document.querySelector('.glow-2');

    if (glow1) {
        glow1.style.transform = `translate(${mouseX * 20}px, ${mouseY * 20}px)`;
    }
    if (glow2) {
        glow2.style.transform = `translate(${-mouseX * 20}px, ${-mouseY * 20}px)`;
    }

    // Parallax for the character container
    const characterContainer = document.querySelector('.character-image-container');
    if (characterContainer) {
        characterContainer.style.transform = `translate(${mouseX * 15}px, ${mouseY * 15}px)`;
    }
});

// Particle Effect
function createParticle() {
    const particle = document.createElement('div');
    particle.classList.add('particle');

    // Randomize position
    particle.style.left = Math.random() * 100 + 'vw';

    // Randomize size
    const size = Math.random() * 5 + 2; // 2px to 7px
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';

    // Randomize duration
    const duration = Math.random() * 3 + 4; // 4s to 7s
    particle.style.animationDuration = duration + 's';

    // Randomize delay
    particle.style.animationDelay = Math.random() * 2 + 's';

    document.querySelector('.background-effects').appendChild(particle);

    // Remove after animation
    setTimeout(() => {
        particle.remove();
    }, duration * 1000);
}

// Create particles periodically
setInterval(createParticle, 300);

// Disable Right Click
document.addEventListener('contextmenu', function (e) {
    e.preventDefault();
});

// Disable Keyboard Shortcuts
document.addEventListener('keydown', function (e) {
    // F12
    if (e.key === 'F12' || e.keyCode === 123) {
        e.preventDefault();
        return false;
    }

    // Ctrl+Shift+I (DevTools)
    if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.keyCode === 73)) {
        e.preventDefault();
        return false;
    }

    // Ctrl+Shift+J (Console)
    if (e.ctrlKey && e.shiftKey && (e.key === 'J' || e.key === 'j' || e.keyCode === 74)) {
        e.preventDefault();
        return false;
    }

    // Ctrl+U (View Source)
    if (e.ctrlKey && (e.key === 'U' || e.key === 'u' || e.keyCode === 85)) {
        e.preventDefault();
        return false;
    }
});
