"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion, useMotionValueEvent } from "framer-motion";

const FRAME_COUNT = 240;

export default function HeroSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= FRAME_COUNT; i++) {
        const img = new Image();
        const paddedIndex = i.toString().padStart(3, '0');
        img.src = `/sequence/ezgif-frame-${paddedIndex}.jpg`;
        img.onload = () => {
            loadedCount++;
            setImagesLoaded(loadedCount);
        };
        loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  // High-performance Native Rendering Loop
  useEffect(() => {
    if (imagesLoaded < FRAME_COUNT || images.length === 0 || !canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    // Disable alpha channel for significant performance boost since we draw fully opaque frames
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const container = containerRef.current;
    let animationFrameId: number;
    let lastRenderedIndex = -1;

    const render = () => {
      const rect = container.getBoundingClientRect();
      const maxScroll = rect.height - window.innerHeight;
      const scrolled = -rect.top;
      
      let progress = scrolled / maxScroll;
      progress = Math.max(0, Math.min(1, progress));
      
      const frameIndex = Math.min(FRAME_COUNT - 1, Math.floor(progress * FRAME_COUNT));

      // Only draw if frame or canvas size changed
      const dpr = window.devicePixelRatio || 1;
      const displayWidth = canvas.clientWidth * dpr;
      const displayHeight = canvas.clientHeight * dpr;
      
      let resized = false;
      if (canvas.width !== displayWidth || canvas.height !== displayHeight) {
        canvas.width = displayWidth;
        canvas.height = displayHeight;
        resized = true;
      }

      if (frameIndex !== lastRenderedIndex || resized) {
        const img = images[frameIndex];
        if (img) {
          const scale = Math.max(
              canvas.width / img.width,
              canvas.height / img.height
          );

          const x = (canvas.width / 2) - (img.width / 2) * scale;
          const y = (canvas.height / 2) - (img.height / 2) * scale;

          ctx.fillStyle = '#0f0b08';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          
          // Disable high quality smoothing which lags heavily on initial scroll
          ctx.imageSmoothingEnabled = false; 
          ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
          
          lastRenderedIndex = frameIndex;
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render(); // Start loop

    return () => cancelAnimationFrame(animationFrameId);
  }, [imagesLoaded, images]);

  // Opacity Transforms for Text
  const op1 = useTransform(scrollYProgress, [0, 0.05, 0.12, 0.16], [0, 1, 1, 0]);
  const op2 = useTransform(scrollYProgress, [0.18, 0.23, 0.32, 0.36], [0, 1, 1, 0]);
  const op3 = useTransform(scrollYProgress, [0.38, 0.43, 0.52, 0.56], [0, 1, 1, 0]);
  const op4 = useTransform(scrollYProgress, [0.58, 0.63, 0.72, 0.76], [0, 1, 1, 0]);
  const op5 = useTransform(scrollYProgress, [0.78, 0.83, 0.90, 0.92], [0, 1, 1, 0]);
  const opLockup = useTransform(scrollYProgress, [0.94, 0.98, 1], [0, 1, 1]);

  return (
    <div ref={containerRef} className="relative h-[600vh] w-full bg-[#0f0b08]">
      {/* Sticky Canvas Container */}
      <div className="sticky top-0 left-0 h-screen w-full overflow-hidden">
        {/* Style dimensions 100%, actual canvas buffer scaled by DPR */}
        <canvas ref={canvasRef} className="absolute inset-0 z-0 w-full h-full object-cover" />
        
        {/* Loading State Overlay */}
        <motion.div 
          initial={{ opacity: 1 }}
          animate={{ opacity: imagesLoaded === FRAME_COUNT ? 0 : 1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#0f0b08]"
        >
          <div className="flex flex-col items-center gap-6 text-white w-64 max-w-full px-6">
            <span className="text-xs uppercase tracking-widest text-[#B07D4F] font-medium">Preparing Experience</span>
            <div className="w-full h-[1px] bg-white/10 relative overflow-hidden">
               <div 
                 className="absolute left-0 top-0 h-full bg-[#B07D4F] transition-all duration-100 ease-linear"
                 style={{ width: `${(imagesLoaded / FRAME_COUNT) * 100}%` }}
               />
            </div>
            <span className="text-xs text-white/40 font-mono">{Math.round((imagesLoaded / FRAME_COUNT) * 100)}%</span>
          </div>
        </motion.div>

        {/* Text Overlays - Absolute positioned centrally */}
        <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none px-6">
           <motion.div style={{ opacity: op1 }} className="absolute text-center">
             <h2 className="text-4xl md:text-6xl lg:text-7xl font-light text-[#f4eae1] tracking-wide drop-shadow-xl">It begins quietly.</h2>
           </motion.div>
           
           <motion.div style={{ opacity: op2 }} className="absolute text-center">
             <h2 className="text-4xl md:text-6xl lg:text-7xl font-light text-[#f4eae1] tracking-wide drop-shadow-xl">With intention.</h2>
           </motion.div>

           <motion.div style={{ opacity: op3 }} className="absolute text-center">
             <h2 className="text-4xl md:text-6xl lg:text-7xl font-light text-[#f4eae1] tracking-wide drop-shadow-xl">Layers unfold.</h2>
           </motion.div>

           <motion.div style={{ opacity: op4 }} className="absolute text-center">
             <h2 className="text-4xl md:text-6xl lg:text-7xl font-light text-[#f4eae1] tracking-wide drop-shadow-xl">Balance takes shape.</h2>
           </motion.div>

           <motion.div style={{ opacity: op5 }} className="absolute text-center">
             <h2 className="text-4xl md:text-6xl lg:text-7xl font-light text-[#f4eae1] tracking-wide drop-shadow-xl">This is not just chai.</h2>
           </motion.div>

           <motion.div style={{ opacity: opLockup }} className="absolute text-center flex flex-col items-center">
             <h1 className="text-7xl md:text-9xl font-light tracking-tighter text-white mb-6 drop-shadow-2xl">House of 5</h1>
             <p className="text-lg md:text-2xl font-light text-[#e8dcc4] tracking-[0.2em] uppercase">Where chai becomes ritual.</p>
           </motion.div>
        </div>
        
        {/* Subtle bottom gradient to blend into next section */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0f0b08] to-transparent z-10" />
      </div>
    </div>
  );
}
