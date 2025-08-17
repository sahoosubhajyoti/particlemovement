const container = document.getElementById('particle-container');

function createParticle(x, y) {
    const particle = document.createElement('div');
    particle.className = 'particle';

    const size = Math.random() * 5 + 2; // Random size between 2px and 7px
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;

    // Set random destination for the animation
    const endX = (Math.random() - 0.5) * window.innerWidth * 0.5;
    const endY = (Math.random() - 0.5) * window.innerHeight * 0.5;

    particle.style.setProperty('--x', `${endX}px`);
    particle.style.setProperty('--y', `${endY}px`);

    container.appendChild(particle);

    // Remove the particle after the animation ends
    particle.addEventListener('animationend', () => {
        particle.remove();
    });
}

// Create particles on mouse movement
document.addEventListener('mousemove', (e) => {
    for (let i = 0; i < 3; i++) { // Create 3 particles per mouse move
        createParticle(e.clientX, e.clientY);
    }
});