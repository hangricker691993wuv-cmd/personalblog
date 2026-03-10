document.addEventListener('DOMContentLoaded', () => {
  initTypewriter();
  initParticles();
  initScrollArrow();
});

// Scroll Arrow Functionality
function initScrollArrow() {
  const scrollArrow = document.querySelector('.scroll-down');
  if (scrollArrow) {
    scrollArrow.addEventListener('click', function() {
      const contentSection = document.querySelector('.content-section');
      if (contentSection) {
        contentSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
}

// Typewriter Effect
function initTypewriter() {
  const elements = document.querySelectorAll('.typewriter-text');
  
  elements.forEach(el => {
    // Check if it's the home page typewriter
    if (el.classList.contains('home-typewriter')) {
      // Use cyclic typewriter for home page
      const words = ['Welcome to My Blog ✨', 'sleepy-ailurus', 'A passionate developer', 'Exploring technology'];
      new TypeWriter(el, words, 2000);
    } else {
      // Just type once for other elements
      const text = el.innerText;
      el.innerText = '';
      let i = 0;
      
      let typeOnce = () => {
        if (i < text.length) {
          el.innerText += text.charAt(i);
          i++;
          setTimeout(typeOnce, 100 + Math.random() * 50);
        }
      };
      typeOnce();
    }
  });
}

// Global cyclic typewriter for demonstration (e.g., in a subtitle or header if added later)
class TypeWriter {
  constructor(txtElement, words, wait = 3000) {
    this.txtElement = txtElement;
    this.words = words;
    this.txt = '';
    this.wordIndex = 0;
    this.wait = parseInt(wait, 10);
    this.type();
    this.isDeleting = false;
  }

  type() {
    const current = this.wordIndex % this.words.length;
    const fullTxt = this.words[current];

    if (this.isDeleting) {
      this.txt = fullTxt.substring(0, this.txt.length - 1);
    } else {
      this.txt = fullTxt.substring(0, this.txt.length + 1);
    }

    this.txtElement.innerText = this.txt;

    let typeSpeed = 100;

    if (this.isDeleting) {
      typeSpeed /= 2;
    }

    if (!this.isDeleting && this.txt === fullTxt) {
      typeSpeed = this.wait;
      this.isDeleting = true;
    } else if (this.isDeleting && this.txt === '') {
      this.isDeleting = false;
      this.wordIndex++;
      typeSpeed = 500;
    }

    setTimeout(() => this.type(), typeSpeed);
  }
}

// Particle Canvas Effect linked to mouse cursor
function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  let particlesArray = [];
  let mouse = {
    x: null,
    y: null,
    radius: 100
  };
  
  window.addEventListener('mousemove', function(event) {
    mouse.x = event.x;
    mouse.y = event.y;
    // Add multiple particles at mouse position
    for (let i = 0; i < 5; i++) {
       particlesArray.push(new Particle());
    }
  });

  window.addEventListener('mouseout', function() {
    mouse.x = undefined;
    mouse.y = undefined;
  });

  window.addEventListener('resize', function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  class Particle {
    constructor() {
      this.x = mouse.x;
      this.y = mouse.y;
      this.size = Math.random() * 5 + 1;
      this.speedX = Math.random() * 3 - 1.5;
      this.speedY = Math.random() * 3 - 1.5;
      // Beautiful glowing colors
      this.color = `hsla(${Math.random() * 60 + 180}, 100%, 70%, 0.8)`;
    }
    
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.size > 0.1) this.size -= 0.1;
    }
    
    draw() {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function handleParticles() {
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
      particlesArray[i].draw();
      
      // Connect particles
      for (let j = i; j < particlesArray.length; j++) {
        const dx = particlesArray[i].x - particlesArray[j].x;
        const dy = particlesArray[i].y - particlesArray[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 50) {
          ctx.beginPath();
          ctx.strokeStyle = particlesArray[i].color.replace('0.8', (1 - distance/50)*0.5);
          ctx.lineWidth = 0.5;
          ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
          ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
          ctx.stroke();
          ctx.closePath();
        }
      }

      if (particlesArray[i].size <= 0.1) {
        particlesArray.splice(i, 1);
        i--;
      }
    }
  }

  function animate() {
    // Clear canvas with slight opacity for trail effect
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Alternatively, use fillRect for motion trails:
    // ctx.fillStyle = 'rgba(26, 26, 46, 0.1)';
    // ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    handleParticles();
    requestAnimationFrame(animate);
  }
  
  animate();
}