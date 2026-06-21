import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@r128/build/three.module.js';

const InvitationWebsite = () => {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const cardRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Initialize Three.js scene
  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0e27);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 2.5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    containerRef.current.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x00d4ff, 1);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xff006e, 0.8);
    pointLight2.position.set(-5, -5, 5);
    scene.add(pointLight2);

    // Create 3D invitation card
    const geometry = new THREE.BoxGeometry(2, 3, 0.1);
    const material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.3,
      roughness: 0.4,
    });
    const card = new THREE.Mesh(geometry, material);
    scene.add(card);
    cardRef.current = card;

    // Canvas texture for card design
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 1200;
    const ctx = canvas.getContext('2d');

    // Card background
    const gradient = ctx.createLinearGradient(0, 0, 800, 1200);
    gradient.addColorStop(0, '#1a1a2e');
    gradient.addColorStop(1, '#0f3460');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 800, 1200);

    // Decorative elements
    ctx.strokeStyle = '#00d4ff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(400, 150, 100, 0, Math.PI * 2);
    ctx.stroke();

    // Text
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 48px "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Your Event', 400, 400);

    ctx.font = '24px "Segoe UI", sans-serif';
    ctx.fillStyle = '#00d4ff';
    ctx.fillText('Crafted with AI', 400, 500);

    ctx.fillStyle = '#888888';
    ctx.font = '18px "Segoe UI", sans-serif';
    ctx.fillText('Premium Digital Invitations', 400, 1100);

    const texture = new THREE.CanvasTexture(canvas);
    material.map = texture;
    material.map.needsUpdate = true;

    // Mouse tracking
    const onMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePos({ x, y });
    };

    // Scroll tracking
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollTop / docHeight);
    };

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);

      if (cardRef.current) {
        // Rotation based on mouse
        cardRef.current.rotation.x = mousePos.y * 0.5;
        cardRef.current.rotation.y = mousePos.x * 0.5;

        // Floating animation
        cardRef.current.position.y = Math.sin(Date.now() * 0.001) * 0.2;

        // Scale on scroll
        const scale = 1 + scrollProgress * 0.3;
        cardRef.current.scale.set(scale, scale, scale);
      }

      renderer.render(scene, camera);
    };

    animate();

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('scroll', onScroll);

    const handleResize = () => {
      const newWidth = containerRef.current?.clientWidth || width;
      const newHeight = containerRef.current?.clientHeight || height;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, [mousePos]);

  return (
    <div className="w-full bg-gradient-to-b from-slate-950 to-blue-950 text-white">
      {/* Hero Section with 3D Card */}
      <div
        ref={containerRef}
        className="relative w-full h-screen flex items-center justify-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0a0e27 0%, #1a1a3e 100%)' }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/30 backdrop-blur-md border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-black tracking-widest">
            <span className="text-cyan-400">INV</span>
            <span className="text-white">ITE</span>
          </div>
          <div className="flex gap-8 text-sm font-medium">
            <a href="#features" className="hover:text-cyan-400 transition">Features</a>
            <a href="#pricing" className="hover:text-cyan-400 transition">Pricing</a>
            <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10">
        <h1 className="text-6xl md:text-8xl font-black tracking-tight text-center mb-6">
          <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Create Magic
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 text-center max-w-2xl">
          AI-powered digital invitations for India
        </p>
      </div>

      {/* Features Section */}
      <section id="features" className="relative z-20 py-32 px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-16">
          {[
            { title: 'AI Design', desc: 'Personalized to your style & culture', icon: '✨' },
            { title: 'Multilingual', desc: 'Tamil, Telugu, Hindi & more', icon: '🌍' },
            { title: 'Analytics', desc: 'Track RSVPs in real-time', icon: '📊' },
          ].map((feature, i) => (
            <div
              key={i}
              className="group p-8 border border-cyan-500/20 rounded-2xl hover:border-cyan-500/50 hover:bg-cyan-500/5 transition-all duration-300"
              style={{
                animation: `slideUp 0.6s ease-out ${i * 0.2}s both`,
              }}
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold mb-2 group-hover:text-cyan-400 transition">
                {feature.title}
              </h3>
              <p className="text-gray-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-20 py-32 px-8 bg-gradient-to-r from-cyan-500/10 to-purple-500/10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 text-center">
          {[
            { num: '10K+', label: 'Invitations Created' },
            { num: '95%', label: 'User Satisfaction' },
            { num: '50+', label: 'Cultural Templates' },
            { num: '24/7', label: 'Support Available' },
          ].map((stat, i) => (
            <div key={i} className="space-y-2">
              <div className="text-5xl font-black text-cyan-400">{stat.num}</div>
              <p className="text-gray-400 text-sm uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="relative z-20 py-32 px-8 max-w-4xl mx-auto text-center">
        <h2 className="text-5xl font-black mb-8">Ready to Create?</h2>
        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
          Start designing your perfect invitation in minutes. No design experience needed.
        </p>
        <button className="px-12 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105">
          Get Started Free →
        </button>
      </section>

      {/* Footer */}
      <footer className="relative z-20 border-t border-cyan-500/20 py-16 px-8 text-center text-gray-500 text-sm">
        <p>© 2024 INVITE. Crafted with AI for India.</p>
      </footer>

      {/* CSS Animations */}
      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        * {
          scroll-behavior: smooth;
        }

        body {
          overflow-x: hidden;
        }
      `}</style>
    </div>
  );
};

export default InvitationWebsite;
