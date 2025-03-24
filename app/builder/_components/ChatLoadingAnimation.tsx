'use client'

import { useEffect, useRef } from 'react';
import anime from 'animejs';

interface ChatLoadingAnimationProps {
  isLoading: boolean;
}

const ChatLoadingAnimation: React.FC<ChatLoadingAnimationProps> = ({ isLoading }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!containerRef.current || !isLoading) return;
    
    containerRef.current.innerHTML = '';
    
    const mainContainer = document.createElement('div');
    mainContainer.className = 'relative w-full h-full min-h-[400px] flex flex-col items-center';
    containerRef.current.appendChild(mainContainer);
    
    const title = document.createElement('div');
    title.className = 'text-blue-600 font-bold text-xl mb-6 mt-6';
    title.textContent = 'Walter is building your imagination';
    mainContainer.appendChild(title);
    
    const blocksCanvas = document.createElement('div');
    blocksCanvas.className = 'relative w-[90%] max-w-[320px] flex-1 overflow-hidden mx-auto';
    blocksCanvas.style.position = 'relative';
    mainContainer.appendChild(blocksCanvas);
    
    const messages = [
      // Brand-focused messages
      "Waltz AI at your service!",
      "Creating something special for you",
      "Waltz magic happening now",
      "Your website is on its way",
      "Getting everything just right",
      
      // Simple action messages
      "Building your perfect page",
      "Making your vision come alive",
      "Creating your dream website",
      "Bringing your ideas to life",
      "Designing your online home",
      
      // Friendly process updates
      "Adding your images and text",
      "Making everything look pretty",
      "Arranging all the elements",
      "Making it look amazing",
      "Perfecting every detail",
      
      // Fun, approachable messages
      "Sprinkling design magic",
      "Adding that special touch",
      "Making your website dreams come true",
      "Putting it all together",
      "Working our Waltz magic",
      
      // Benefit-focused messages
      "Creating a site visitors will love",
      "Making your business shine online",
      "Building something you'll be proud of",
      "Helping you stand out online",
      "Crafting your perfect online look",
      
      // Business-friendly messages
      "Building your online storefront",
      "Creating your brand experience",
      "Designing with your customers in mind",
      "Making your business look great",
      "Helping you attract more visitors",
      
      // Reassuring messages
      "Almost there, looking great!",
      "Final touches in progress",
      "Your website is taking shape",
      "You're going to love this",
      "Just a moment longer"
    ];
        
    const createLayouts = () => {
      const existingBlocks = blocksCanvas.querySelectorAll('.building-block');
      existingBlocks.forEach(block => {
        anime({
          targets: block,
          translateY: [0, 20],
          opacity: [1, 0],
          duration: 300,
          easing: 'easeOutQuad',
          complete: () => block.remove()
        });
      });
      
      setTimeout(() => {
        const shuffledMessages = [...messages].sort(() => Math.random() - 0.5);
        
        const layouts = [
          () => {
            const blocks = [];
            
            blocks.push(createBlock(blocksCanvas, '100%', '40px', 0, 20, 'rgba(59, 130, 246, 0.7)'));
            
            blocks.push(createBlock(blocksCanvas, '100%', '100px', 0, 70, 'rgba(124, 58, 237, 0.7)'));
            
            const blockWidth = '30%';
            blocks.push(createBlock(blocksCanvas, blockWidth, '80px', 0, 180, 'rgba(236, 72, 153, 0.7)'));
            blocks.push(createBlock(blocksCanvas, blockWidth, '80px', 35, 180, 'rgba(16, 185, 129, 0.7)'));
            blocks.push(createBlock(blocksCanvas, blockWidth, '80px', 70, 180, 'rgba(245, 158, 11, 0.7)'));
            
            blocks.push(createBlock(blocksCanvas, '100%', '30px', 0, 270, 'rgba(59, 130, 246, 0.5)'));
            blocks.push(createBlock(blocksCanvas, '80%', '50px', 10, 310, 'rgba(59, 130, 246, 0.4)'));
            
            blocks.push(createBlock(blocksCanvas, '100%', '50px', 0, 370, 'rgba(75, 85, 99, 0.6)'));
            
            addRandomTextToBlocks(blocks, shuffledMessages);
            
            return blocks;
          },
          
          () => {
            const blocks = [];
            
            blocks.push(createBlock(blocksCanvas, '100%', '40px', 0, 20, 'rgba(59, 130, 246, 0.7)'));
            
            blocks.push(createBlock(blocksCanvas, '100%', '120px', 0, 70, 'rgba(236, 72, 153, 0.7)'));
            
            blocks.push(createBlock(blocksCanvas, '47.5%', '80px', 0, 200, 'rgba(16, 185, 129, 0.7)'));
            blocks.push(createBlock(blocksCanvas, '47.5%', '80px', 52.5, 200, 'rgba(245, 158, 11, 0.7)'));
            blocks.push(createBlock(blocksCanvas, '47.5%', '80px', 0, 290, 'rgba(236, 72, 153, 0.6)'));
            blocks.push(createBlock(blocksCanvas, '47.5%', '80px', 52.5, 290, 'rgba(124, 58, 237, 0.7)'));
            
            addRandomTextToBlocks(blocks, shuffledMessages);
            
            return blocks;
          },
          
          () => {
            const blocks = [];
            
            blocks.push(createBlock(blocksCanvas, '100%', '50px', 0, 20, 'rgba(59, 130, 246, 0.7)'));
            
            blocks.push(createBlock(blocksCanvas, '100%', '130px', 0, 80, 'rgba(124, 58, 237, 0.7)'));
            
            for (let i = 0; i < 3; i++) {
              blocks.push(createBlock(blocksCanvas, '100%', '60px', 0, 220 + (i * 70), 'rgba(16, 185, 129, 0.6)'));
            }
            
            addRandomTextToBlocks(blocks, shuffledMessages);
            
            return blocks;
          }
        ];
        
        const randomLayout = layouts[Math.floor(Math.random() * layouts.length)];
        randomLayout();
        
        createFloatingParticles(blocksCanvas, 30);
      }, 400);
    };
    
    const addRandomTextToBlocks = (blocks: HTMLElement[], messages: string[]) => {
      const numBlocksWithText = Math.min(blocks.length, Math.floor(Math.random() * 3) + 3);
      
      const shuffledBlocks = [...blocks].sort(() => Math.random() - 0.5);
      
      for (let i = 0; i < numBlocksWithText; i++) {
        if (i < messages.length && shuffledBlocks[i]) {
          addTextToBlock(shuffledBlocks[i], messages[i]);
        }
      }
    };
    
    const addTextToBlock = (block: HTMLElement, text: string) => {
      const textEl = document.createElement('div');
      textEl.className = 'text-white text-xs md:text-sm font-medium text-center px-2';
      textEl.style.opacity = '0';
      textEl.textContent = text;
      textEl.style.textShadow = '0 1px 2px rgba(0,0,0,0.2)';
      block.appendChild(textEl);
      
      anime({
        targets: textEl,
        opacity: [0, 1],
        scale: [0.9, 1],
        duration: 500,
        delay: 300,
        easing: 'easeOutQuad'
      });
    };
    
    const createBlock = (
      parent: HTMLElement, 
      width: string, 
      height: string, 
      left: number, 
      top: number, 
      color: string
    ) => {
      const block = document.createElement('div');
      block.className = 'building-block absolute rounded-md flex items-center justify-center';
      block.style.width = width;
      block.style.height = height;
      block.style.left = `${left}%`;
      block.style.top = `${top}px`;
      block.style.backgroundColor = color;
      block.style.opacity = '0';
      block.style.transform = 'translateY(20px)';
      block.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
      parent.appendChild(block);
      
      anime({
        targets: block,
        translateY: [20, 0],
        opacity: [0, 1],
        duration: 600,
        delay: anime.random(100, 500),
        easing: 'easeOutQuad'
      });
      
      return block;
    };
    
    const createFloatingParticles = (parent: HTMLElement, count: number) => {
      for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle absolute rounded-full';
        
        const size = anime.random(4, 8);
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        particle.style.left = `${anime.random(0, 100)}%`;
        particle.style.top = `${anime.random(20, 400)}px`;
        
        const colors = ['#3B82F6', '#8B5CF6', '#EC4899', '#10B981', '#F59E0B'];
        particle.style.backgroundColor = colors[anime.random(0, colors.length - 1)];
        
        parent.appendChild(particle);
        
        anime({
          targets: particle,
          translateX: () => anime.random(-30, 30),
          translateY: () => anime.random(-30, 30),
          opacity: [0.8, 0],
          scale: [1, 1.5],
          duration: anime.random(1500, 3000),
          easing: 'easeOutQuad',
          loop: true,
          direction: 'alternate'
        });
      }
    };
    
    createLayouts();
    
    const layoutInterval = setInterval(createLayouts, 5000);
    
    return () => {
      clearInterval(layoutInterval);
      anime.remove('*');
    };
  }, [isLoading]);
  
  if (!isLoading) return null;
  
  return (
    <div 
      ref={containerRef} 
      className="w-full h-full flex-1 bg-white overflow-hidden flex items-center justify-center"
    />
  );
};

export default ChatLoadingAnimation;