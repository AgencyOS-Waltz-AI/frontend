'use client'

import { useEffect, useRef } from 'react';
import anime from 'animejs';

const BuildingBlocksAnimation = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const animationRef = useRef<any>(null);
  const currentRowsRef = useRef<number>(1);
  
  const cleanupAnimation = () => {
    if (animationRef.current) {
      animationRef.current.pause();
    }
    if (containerRef.current) {
      containerRef.current.innerHTML = '';
    }
  };

  const messages = [
    "Walter AI is building your imagination",
    "Transforming your vision into reality",
    "Crafting your perfect landing page",
    "Walter AI - Your creative partner",
    "Building digital experiences that inspire",
    "Your ideas, our expertise",
    "Designing your web presence",
    "Walter AI magic in progress",
    "Pixels coming together beautifully",
    "Turning code into art",
    "Creating stunning web solutions",
    "Bringing your concepts to life",
    "Elevating your online presence",
    "Seamlessly blending design and function",
    "Crafting digital masterpieces",
    "Your vision, our innovation",
    "Building the future of web design",
    "Transforming ideas into digital reality",
    "Designing with purpose and precision",
    "Making your digital dreams come true",
    "Weaving digital excellence together",
    "Architecting your online success story",
    "Where creativity meets technology",
    "Breathing life into your web ideas",
    "Crafting experiences that captivate",
    "Your website, reimagined beautifully",
    "Engineering digital brilliance for you",
    "Walter AI - Where imagination thrives",
    "Sculpting your perfect digital presence",
    "Turning possibilities into realities"
  ];

  useEffect(() => {
    if (!containerRef.current) return;
    
    cleanupAnimation();
    
    // Calculate responsive dimensions based on viewport width
    const containerWidth = window.innerWidth * 0.7; // 70vw
    const margin = containerWidth * 0.05; // 5% margin
    const usableWidth = containerWidth - (margin * 2); // Width minus margins
    
    const createBlock = (xPercent: number, y: number, widthPercent: number, height: number, delay: number, color: string, text?: string) => {
      const block = document.createElement('div');
      block.classList.add('building-block');
      
      // Calculate actual width and position based on percentages of usable width
      const width = usableWidth * (widthPercent / 100);
      const x = margin + (usableWidth * (xPercent / 100));
      
      block.style.width = `${width}px`;
      block.style.height = `${height}px`;
      block.style.backgroundColor = color;
      block.style.opacity = '0';
      block.style.position = 'absolute';
      block.style.left = `${x}px`;
      block.style.top = `${y}px`;
      block.style.borderRadius = '8px';
      block.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
      block.style.display = 'flex';
      block.style.alignItems = 'center';
      block.style.justifyContent = 'center';
      block.style.overflow = 'hidden';
      block.style.padding = '12px';
      containerRef.current?.appendChild(block);
      
      if (text) {
        const textElement = document.createElement('div');
        textElement.classList.add('block-text');
        textElement.textContent = text;
        textElement.style.color = 'white';
        textElement.style.fontFamily = "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif";
        textElement.style.fontWeight = '600';
        textElement.style.fontSize = width > 300 ? '24px' : '16px';
        textElement.style.textAlign = 'center';
        textElement.style.opacity = '0';
        textElement.style.transform = 'translateY(10px)';
        textElement.style.textShadow = '0 2px 4px rgba(0,0,0,0.2)';
        textElement.style.letterSpacing = '0.02em';
        block.appendChild(textElement);
      }
      
      return block;
    };
    
    const createProgressivePattern = () => {
      const blocks = containerRef.current?.querySelectorAll('.building-block');
      blocks?.forEach(block => block.remove());
      
      const shuffledMessages = [...messages].sort(() => 0.5 - Math.random());
      const elements: HTMLDivElement[] = [];
      
      const rowCount = currentRowsRef.current;
      
      // Header row (always present)
      if (rowCount >= 1) {
        // xPercent: 0, widthPercent: 100 (full width)
        const header = createBlock(0, 50, 100, 80, 100, 'rgba(59, 130, 246, 0.7)', 
          shuffledMessages[0]);
        elements.push(header);
      }
      
      // Hero row
      if (rowCount >= 2) {
        const hero = createBlock(0, 150, 100, 180, 300, 'rgba(124, 58, 237, 0.7)', 
          shuffledMessages[1]);
        elements.push(hero);
      }
      
      // Feature blocks row - 3 equal blocks with small gaps
      if (rowCount >= 3) {
        const block1 = createBlock(0, 350, 31, 140, 500, 'rgba(236, 72, 153, 0.7)', 
          shuffledMessages[2]);
        const block2 = createBlock(34, 350, 31, 140, 600, 'rgba(16, 185, 129, 0.7)', 
          shuffledMessages[3]);
        const block3 = createBlock(68, 350, 31, 140, 700, 'rgba(245, 158, 11, 0.7)', 
          shuffledMessages[4]);
        elements.push(block1, block2, block3);
      }
      
      // Content row - content (65%) and sidebar (30%)
      if (rowCount >= 4) {
        const content = createBlock(0, 510, 65, 160, 800, 'rgba(249, 115, 22, 0.7)', 
          shuffledMessages[5]);
        const sidebar = createBlock(68, 510, 31, 160, 900, 'rgba(5, 150, 105, 0.7)', 
          shuffledMessages[6]);
        elements.push(content, sidebar);
      }
      
      // Footer row
      if (rowCount >= 5) {
        const footer = createBlock(0, 690, 100, 80, 1000, 'rgba(59, 130, 246, 0.7)', 
          shuffledMessages[7]);
        elements.push(footer);
      }
      
      animationRef.current = anime.timeline({
        easing: 'easeOutElastic(1, .5)',
      });
      
      animationRef.current.add({
        targets: elements,
        translateY: [100, 0],
        opacity: [0, 1],
        delay: anime.stagger(150),
        duration: 800,
      });
      
      animationRef.current.add({
        targets: '.block-text',
        translateY: [10, 0],
        opacity: [0, 1],
        delay: anime.stagger(100),
        duration: 800,
        easing: 'easeOutQuad',
      }, '-=500');
      
      setTimeout(() => {
        anime({
          targets: elements,
          translateY: [0, -50],
          opacity: [1, 0],
          delay: anime.stagger(50),
          duration: 500,
          easing: 'easeOutQuad',
          complete: () => {
            currentRowsRef.current = currentRowsRef.current >= 5 ? 1 : currentRowsRef.current + 1;
            createProgressivePattern();
          }
        });
      }, 5000);
    };
    
    const createParticles = () => {
      for (let i = 0; i < 30; i++) {
        const dot = document.createElement('div');
        dot.classList.add('building-particle');
        dot.style.position = 'absolute';
        dot.style.width = `${Math.random() * 8 + 2}px`;
        dot.style.height = `${Math.random() * 8 + 2}px`;
        dot.style.backgroundColor = `hsl(${Math.random() * 60 + 200}, 80%, 70%)`;
        dot.style.borderRadius = '50%';
        dot.style.opacity = '0';
        dot.style.zIndex = '30';
        containerRef.current?.appendChild(dot);
        
        anime({
          targets: dot,
          translateX: () => [anime.random(-500, 500), anime.random(-200, 200)],
          translateY: () => [anime.random(-500, 500), anime.random(-200, 200)],
          opacity: [
            { value: 0, duration: 0 },
            { value: 0.8, duration: 300 },
            { value: 0, duration: 700 }
          ],
          scale: [0.5, 1.5],
          delay: anime.random(0, 2000),
          duration: 2000,
          loop: true,
          easing: 'easeOutQuad'
        });
      }
    };
    
    // Add window resize handler to update layout when viewport changes
    const handleResize = () => {
      cleanupAnimation();
      createProgressivePattern();
      createParticles();
    };
    
    window.addEventListener('resize', handleResize);
    
    createProgressivePattern();
    createParticles();
    
    return () => {
      cleanupAnimation();
      anime.remove('.building-block');
      anime.remove('.building-particle');
      anime.remove('.block-text');
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 overflow-hidden z-40 mx-auto" 
      style={{ width: '70vw', height: '100%', left: '50%', transform: 'translateX(-50%)' }}
    />
  );
};

export default BuildingBlocksAnimation;