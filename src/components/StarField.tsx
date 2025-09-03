import React, { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinkleSpeed: number;
  color: string;
  type: 'normal' | 'bright' | 'colorful';
}

interface Connection {
  from: Star;
  to: Star;
  opacity: number;
}

interface ShootingStar {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  size: number;
  speed: number;
  life: number;
  maxLife: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
}

const StarField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const connectionsRef = useRef<Connection[]>([]);
  const shootingStarsRef = useRef<ShootingStar[]>([]);
  const particlesRef = useRef<Particle[]>([]);
  const animationIdRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const colors = [
      'hsl(189, 100%, 56%)', // Cyan
      'hsl(280, 100%, 70%)', // Purple
      'hsl(320, 100%, 65%)', // Pink
      'hsl(60, 100%, 80%)',  // Light Yellow
      'hsl(120, 60%, 70%)',  // Green
      'hsl(15, 100%, 70%)',  // Orange
    ];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      generateStars();
    };

    const generateStars = () => {
      const stars: Star[] = [];
      const numStars = Math.min(200, Math.floor((canvas.width * canvas.height) / 7000));
      
      for (let i = 0; i < numStars; i++) {
        const type = Math.random() < 0.7 ? 'normal' : Math.random() < 0.8 ? 'bright' : 'colorful';
        let color = 'hsl(189, 100%, 56%)'; // Default cyan
        
        if (type === 'colorful') {
          color = colors[Math.floor(Math.random() * colors.length)];
        } else if (type === 'bright') {
          color = 'hsl(60, 100%, 90%)'; // Bright white-yellow
        }
        
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2.5 + 0.5,
          opacity: Math.random() * 0.8 + 0.2,
          twinkleSpeed: Math.random() * 0.02 + 0.005,
          color,
          type,
        });
      }

      starsRef.current = stars;
      generateConnections();
    };

    const generateConnections = () => {
      const connections: Connection[] = [];
      const stars = starsRef.current;
      const maxDistance = 120;
      const maxConnections = Math.floor(stars.length * 0.12);
      
      for (let i = 0; i < maxConnections && i < stars.length; i++) {
        const star1 = stars[i];
        
        for (let j = i + 1; j < stars.length; j++) {
          const star2 = stars[j];
          const distance = Math.sqrt(
            Math.pow(star1.x - star2.x, 2) + Math.pow(star1.y - star2.y, 2)
          );
          
          if (distance < maxDistance && Math.random() < 0.3) {
            connections.push({
              from: star1,
              to: star2,
              opacity: Math.max(0, (1 - distance / maxDistance) * 0.4),
            });
            
            if (connections.length >= maxConnections) break;
          }
        }
        
        if (connections.length >= maxConnections) break;
      }
      
      connectionsRef.current = connections;
    };

    const createShootingStar = () => {
      const shootingStar: ShootingStar = {
        x: Math.random() * canvas.width,
        y: -50,
        targetX: Math.random() * canvas.width,
        targetY: canvas.height + 50,
        size: Math.random() * 2 + 1,
        speed: Math.random() * 3 + 2,
        life: 1,
        maxLife: 1,
      };
      shootingStarsRef.current.push(shootingStar);
    };

    const createParticles = (x: number, y: number, count: number = 5) => {
      for (let i = 0; i < count; i++) {
        const particle: Particle = {
          x,
          y,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2,
          size: Math.random() * 1.5 + 0.5,
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 1,
          maxLife: 60 + Math.random() * 60,
        };
        particlesRef.current.push(particle);
      }
    };

    // Create shooting stars periodically
    setInterval(() => {
      if (Math.random() < 0.3) {
        createShootingStar();
      }
    }, 3000);

    // Create particles periodically
    setInterval(() => {
      if (particlesRef.current.length < 20) {
        createParticles(
          Math.random() * canvas.width,
          Math.random() * canvas.height,
          1
        );
      }
    }, 500);

    const animate = () => {
      if (!ctx || !canvas) return;
      
      // Create gradient background
      const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, Math.max(canvas.width, canvas.height) / 2
      );
      gradient.addColorStop(0, 'hsl(215, 40%, 12%)');
      gradient.addColorStop(0.5, 'hsl(215, 35%, 8%)');
      gradient.addColorStop(1, 'hsl(215, 28%, 5%)');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const time = Date.now() * 0.001;

      // Draw nebula-like overlay
      const nebulaGradient = ctx.createRadialGradient(
        canvas.width * 0.3, canvas.height * 0.3, 0,
        canvas.width * 0.3, canvas.height * 0.3, canvas.width * 0.4
      );
      nebulaGradient.addColorStop(0, 'hsla(280, 100%, 50%, 0.03)');
      nebulaGradient.addColorStop(0.5, 'hsla(189, 100%, 50%, 0.02)');
      nebulaGradient.addColorStop(1, 'transparent');
      
      ctx.fillStyle = nebulaGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      connectionsRef.current.forEach(connection => {
        const { from, to, opacity } = connection;
        
        ctx.strokeStyle = `hsla(189, 100%, 56%, ${opacity * 0.6})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();
      });

      // Draw stars
      starsRef.current.forEach(star => {
        const twinkle = Math.sin(time * star.twinkleSpeed * 10) * 0.3 + 0.7;
        const finalOpacity = star.opacity * twinkle;
        
        // Star glow based on type
        let glowColor = star.color;
        let glowIntensity = star.size * 2;
        
        if (star.type === 'bright') {
          glowIntensity *= 1.5;
        } else if (star.type === 'colorful') {
          glowIntensity *= 1.2;
        }
        
        ctx.shadowColor = glowColor;
        ctx.shadowBlur = glowIntensity;
        
        ctx.fillStyle = `${star.color.slice(0, -1)}, ${finalOpacity})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
        
        // Reset shadow
        ctx.shadowBlur = 0;
        
        // Brighter center
        if (star.type === 'bright' || star.type === 'colorful') {
          const centerColor = star.type === 'bright' 
            ? 'hsla(60, 100%, 95%, ' 
            : `${star.color.slice(0, -1).replace(/,\s*\d+%/, ', 90%')}, `;
          
          ctx.fillStyle = `${centerColor}${finalOpacity})`;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size * 0.4, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Update and draw shooting stars
      shootingStarsRef.current = shootingStarsRef.current.filter(star => {
        star.x += (star.targetX - star.x) * 0.02 * star.speed;
        star.y += (star.targetY - star.y) * 0.02 * star.speed;
        star.life -= 0.01;
        
        if (star.life > 0) {
          // Draw shooting star trail
          ctx.shadowColor = 'hsl(60, 100%, 80%)';
          ctx.shadowBlur = 10;
          
          const trailLength = 20;
          for (let i = 0; i < trailLength; i++) {
            const alpha = (star.life * (trailLength - i)) / trailLength;
            ctx.fillStyle = `hsla(60, 100%, 80%, ${alpha * 0.8})`;
            ctx.beginPath();
            ctx.arc(
              star.x - (star.targetX - star.x) * 0.01 * i,
              star.y - (star.targetY - star.y) * 0.01 * i,
              star.size * (1 - i / trailLength),
              0,
              Math.PI * 2
            );
            ctx.fill();
          }
          
          ctx.shadowBlur = 0;
          return true;
        }
        return false;
      });

      // Update and draw particles
      particlesRef.current = particlesRef.current.filter(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.02; // Gravity
        particle.life--;
        
        if (particle.life > 0) {
          const alpha = particle.life / particle.maxLife;
          ctx.fillStyle = `${particle.color.slice(0, -1)}, ${alpha * 0.8})`;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fill();
          return true;
        }
        return false;
      });

      animationIdRef.current = requestAnimationFrame(animate);
    };

    resizeCanvas();
    animate();

    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full z-0"
      style={{ background: 'hsl(215, 28%, 7%)' }}
    />
  );
};

export default StarField;