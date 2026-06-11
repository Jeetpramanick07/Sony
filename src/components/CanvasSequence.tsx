"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

export default function CanvasSequence() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const { scrollYProgress } = useScroll();

  const totalFrames = 240;

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      // Format number to 3 digits (001, 002, etc.)
      const paddedIndex = i.toString().padStart(3, "0");
      img.src = `/exploded/ezgif-frame-${paddedIndex}.jpg`;
      
      img.onload = () => {
        loadedCount++;
        if (loadedCount === totalFrames) {
          setImages(loadedImages);
          // Draw first frame immediately
          if (canvasRef.current) {
            const ctx = canvasRef.current.getContext("2d");
            if (ctx && loadedImages[0]) {
              renderFrame(ctx, canvasRef.current, loadedImages[0]);
            }
          }
        }
      };
      loadedImages.push(img);
    }
  }, []);

  const renderFrame = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, img: HTMLImageElement) => {
    // Fill background to match #050505
    ctx.fillStyle = "#050505";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Calculate aspect ratio and scaling to fit image gracefully
    const hRatio = canvas.width / img.width;
    const vRatio = canvas.height / img.height;
    const ratio = Math.max(hRatio, vRatio); // Use max for cover, min for contain. Let's use max for full screen seamless feel.
    
    // Actually, since it's a specific product render, maybe contain is better so we don't crop the headphones.
    // Wait, the user prompt says: "scaled to fit while preserving aspect ratio." Let's use `Math.min` so it contains.
    // If it contains, the background color handles the rest.
    const containRatio = Math.min(canvas.width / img.width, canvas.height / img.height) * 0.9; // 0.9 for slight padding

    const centerShift_x = (canvas.width - img.width * containRatio) / 2;
    const centerShift_y = (canvas.height - img.height * containRatio) / 2;

    ctx.drawImage(
      img,
      0, 0, img.width, img.height,
      centerShift_x, centerShift_y, img.width * containRatio, img.height * containRatio
    );
  };

  // Sync canvas with scroll
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (images.length === 0 || !canvasRef.current) return;

    // Map scroll progress to frame index
    const frameIndex = Math.min(
      totalFrames - 1,
      Math.floor(latest * totalFrames)
    );

    const ctx = canvasRef.current.getContext("2d");
    if (ctx && images[frameIndex]) {
      requestAnimationFrame(() => {
        if (canvasRef.current) { // check again in callback
          renderFrame(ctx, canvasRef.current, images[frameIndex]);
        }
      });
    }
  });

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        // Redraw current frame
        if (images.length > 0) {
          const currentProgress = scrollYProgress.get();
          const frameIndex = Math.min(
            totalFrames - 1,
            Math.floor(currentProgress * totalFrames)
          );
          const ctx = canvasRef.current.getContext("2d");
          if (ctx) {
             renderFrame(ctx, canvasRef.current, images[frameIndex]);
          }
        }
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize(); // Init size

    return () => window.removeEventListener("resize", handleResize);
  }, [images, scrollYProgress]);

  return (
    <div className="w-full h-screen bg-[#050505]">
      <canvas
        ref={canvasRef}
        className="block w-full h-full"
      />
    </div>
  );
}
