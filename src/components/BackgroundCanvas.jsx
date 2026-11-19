import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const TOTAL_FRAMES = 240;

const padZero = (num, size = 3) => {
  let s = num + "";
  while (s.length < size) s = "0" + s;
  return s;
};

export default function BackgroundCanvas() {
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Track scroll progress of the entire document
  const { scrollYProgress } = useScroll();

  // Map scroll progress (0 to 1) to frame indices (1 to 240)
  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, TOTAL_FRAMES]);

  // Preload high-resolution images
  useEffect(() => {
    let isMounted = true;
    const loadedImages = [];
    let loadedCounter = 0;

    const handleLoad = () => {
      if (!isMounted) return;
      loadedCounter++;
      setLoadedCount(loadedCounter);
      
      if (loadedCounter >= TOTAL_FRAMES) {
        setIsLoading(false);
      }
    };

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const filename = `/Final_frames/Final_frames/frame_${padZero(i)}.jpg`;
      img.src = filename;
      img.onload = handleLoad;
      img.onerror = handleLoad;
      loadedImages.push(img);
    }

    setImages(loadedImages);

    return () => {
      isMounted = false;
    };
  }, []);

  // Canvas render loop
  useEffect(() => {
    if (isLoading || images.length === 0) return;

    let animationFrameId;

    const render = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const currentFrame = Math.max(
        1,
        Math.min(TOTAL_FRAMES, Math.round(frameIndex.get()))
      );

      const img = images[currentFrame - 1];
      if (img && img.complete) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.filter = 'contrast(108%) brightness(103%) saturate(104%)';
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const imgRatio = img.width / img.height;
        const canvasRatio = canvas.width / canvas.height;
        let drawWidth, drawHeight, drawX, drawY;

        if (canvasRatio > imgRatio) {
          drawWidth = canvas.width;
          drawHeight = canvas.width / imgRatio;
          drawX = 0;
          drawY = (canvas.height - drawHeight) / 2;
        } else {
          drawWidth = canvas.height * imgRatio;
          drawHeight = canvas.height;
          drawX = (canvas.width - drawWidth) / 2;
          drawY = 0;
        }

        ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isLoading, images, frameIndex]);

  // Handle window resizing with HiDPI screen support
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.max(window.devicePixelRatio || 1, 1);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      {/* Fixed Canvas underneath the entire page content with crisp edge image rendering */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full object-cover z-0 pointer-events-none opacity-100"
        style={{ imageRendering: '-webkit-optimize-contrast' }}
      />

      {/* Subtle crisp top/bottom & left vignettes for typography contrast */}
      <div className="fixed inset-x-0 top-0 h-28 bg-gradient-to-b from-black/60 to-transparent pointer-events-none z-10" />
      <div className="fixed inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/60 to-transparent pointer-events-none z-10" />
      <div className="fixed inset-y-0 left-0 w-full sm:w-1/2 lg:w-5/12 bg-gradient-to-r from-black/80 via-black/40 to-transparent pointer-events-none z-10" />


      {/* Global Preloader Overlay */}
      {isLoading && (
        <div className="fixed inset-0 flex flex-col items-center justify-center bg-black z-50">
          <div className="space-y-4 text-center">
            <div className="w-16 h-[2px] bg-white/10 mx-auto relative overflow-hidden">
              <motion.div
                className="absolute top-0 left-0 h-full bg-white"
                initial={{ width: 0 }}
                animate={{ width: `${(loadedCount / TOTAL_FRAMES) * 100}%` }}
              />
            </div>
            <p className="text-xs font-mono tracking-[0.2em] text-white/50 uppercase">
              Loading Background Sequence: {Math.round((loadedCount / TOTAL_FRAMES) * 100)}%
            </p>
          </div>
        </div>
      )}
    </>
  );
}
