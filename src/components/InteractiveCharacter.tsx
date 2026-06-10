import { useState, useEffect, useRef } from 'react';

export default function InteractiveCharacter() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Normalized target mouse coordinates [-1 to 1]
  const [targetPos, setTargetPos] = useState({ x: 0, y: 0 });
  const [smoothPos, setSmoothPos] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [breathCycle, setBreathCycle] = useState(0);
  const [clickReaction, setClickReaction] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const normX = (e.clientX / innerWidth) * 2 - 1;
      const normY = (e.clientY / innerHeight) * 2 - 1;
      setTargetPos({ x: normX, y: normY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    let animationFrameId: number;
    let currentX = 0;
    let currentY = 0;

    // High performance animation loop
    const animate = () => {
      currentX += (targetPos.x - currentX) * 0.11; // Smooth springy response
      currentY += (targetPos.y - currentY) * 0.11;

      setSmoothPos({ x: currentX, y: currentY });
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    // Random natural blink intervals
    let blinkTimeout: NodeJS.Timeout;
    const triggerBlink = () => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 140);
      const nextBlink = 2500 + Math.random() * 4500;
      blinkTimeout = setTimeout(triggerBlink, nextBlink);
    };
    blinkTimeout = setTimeout(triggerBlink, 3000);

    // Continuous micro-breathing loop
    const breathInterval = setInterval(() => {
      setBreathCycle((prev) => (prev + 0.04) % (Math.PI * 2));
    }, 30);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      clearTimeout(blinkTimeout);
      clearInterval(breathInterval);
    };
  }, [targetPos]);

  // Animated measurements
  const breathY = Math.sin(breathCycle) * 3;
  const breathHeight = 1 + Math.sin(breathCycle) * 0.005;
  const headRotateY = smoothPos.x * 26; // up to 26 deg rotation
  const headRotateX = -smoothPos.y * 20; // up to 20 deg tilt
  const dynamicGlareOffset = smoothPos.x * 16; // Parallax glare movement

  const handleCharacterClick = () => {
    if (clickReaction) return;
    setClickReaction(true);
    setTimeout(() => setClickReaction(false), 1000);
  };

  return (
    <div 
      ref={containerRef}
      onClick={handleCharacterClick}
      className="relative flex items-center justify-center w-full max-w-[420px] h-[440px] select-none cursor-pointer overflow-visible"
      style={{ perspective: 1000 }}
    >
      {/* Dynamic ambient background light core */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full blur-[90px] transition-all duration-500 pointer-events-none" 
        style={{
          background: clickReaction 
            ? 'radial-gradient(circle, rgba(195,26,224,0.18) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(88,63,230,0.1) 0%, transparent 70%)'
        }}
      />

      {/* Assembly Container with Perspective Transform */}
      <div
        className="relative w-full h-full flex items-center justify-center"
        style={{
          transform: `scale(${breathHeight})`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Body/Torso and Hoodie */}
        <div 
          className="absolute bottom-2 w-56 h-48 flex flex-col items-center justify-start pointer-events-none transition-transform duration-100 ease-out"
          style={{
            transform: `translate(${smoothPos.x * 15}px, ${breathY + 10}px) rotateY(${smoothPos.x * 10}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Tech Hoodie Shoulders */}
          <div className="relative w-52 h-36 bg-gradient-to-b from-[#1b1928] via-[#14121e] to-[#0b0a11] border border-white/5 rounded-t-[56px] shadow-[0_15px_30px_rgba(0,0,0,0.65),inset_0_4px_12px_rgba(255,255,255,0.06)] flex flex-col items-center">
            
            {/* Hoodie Zipper */}
            <div className="absolute top-0 bottom-0 w-[2px] bg-[#27243b]" />

            {/* Zipper slider */}
            <div className="absolute top-8 w-1.5 h-3.5 bg-gradient-to-b from-gray-300 to-gray-500 rounded-sm shadow-sm border border-white/10" />

            {/* Hoodie collars */}
            <div className="absolute top-0 left-12 w-8 h-10 bg-[#25223a] rounded-b-xl border-t border-r border-[#3b365a] -rotate-12 shadow-sm" />
            <div className="absolute top-0 right-12 w-8 h-10 bg-[#25223a] rounded-b-xl border-t border-l border-[#3b365a] rotate-12 shadow-sm" />

            {/* Drawstrings */}
            <div className="absolute top-6 left-14 flex flex-col items-center">
               <div 
                 className="w-1 h-14 bg-[#2f2b4a] rounded-full origin-top transition-transform duration-200"
                 style={{ transform: `rotate(${smoothPos.x * -15 - 5}deg)` }}
               >
                 <div className="absolute bottom-0 left-0 w-1 h-3 bg-gradient-to-b from-gray-300 to-gray-600 rounded-full" />
               </div>
            </div>
            <div className="absolute top-6 right-14 flex flex-col items-center">
               <div 
                 className="w-1 h-16 bg-[#2f2b4a] rounded-full origin-top transition-transform duration-200"
                 style={{ transform: `rotate(${smoothPos.x * -15 + 5}deg)` }}
               >
                 <div className="absolute bottom-0 left-0 w-1 h-3 bg-gradient-to-b from-gray-300 to-gray-600 rounded-full" />
               </div>
            </div>

            {/* Beat pulse indicator panel */}
            <div className="absolute top-16 w-14 h-5 rounded-md bg-[#050407] border border-primary/25 overflow-hidden flex items-center justify-center px-1">
              <div 
                className={`w-full h-1 relative flex items-center justify-between`}
              >
                <div className={`w-2 h-2 rounded-full absolute transition-all duration-300 ${clickReaction ? 'bg-accent left-8 scale-150' : 'bg-primary left-2 animate-ping'}`} />
                <svg width="36" height="5" viewBox="0 0 36 5" fill="none" className="opacity-60 text-primary">
                  <path d="M0 2.5H10L13 0.5L16 4.5L19 1.5L21 2.5H36" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Head Assembly */}
        <div
          className="relative w-64 h-64 flex items-center justify-center"
          style={{
            transform: `translateY(${breathY - 22}px) rotateX(${headRotateX}deg) rotateY(${headRotateY}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Back Volume Hair (for seamless 3D depth wrapping) */}
          <div 
            className="absolute top-0 w-52 h-56 bg-[#0f0e15] rounded-b-[44px] rounded-t-[96px] shadow-2xl pointer-events-none"
            style={{
              transform: `translate(${smoothPos.x * -6}px, ${smoothPos.y * -3}px) translateZ(-36px)`,
            }}
          />

          {/* Left & Right Ears (clay sculpt style with depth shadow offset) */}
          <div 
            className="absolute left-6 w-5 h-10 bg-gradient-to-r from-[#d9d8e5] to-[#c2c1d3] dark:from-[#c5c3d4] dark:to-[#aba9b8] rounded-l-full shadow-sm"
            style={{ transform: `translateZ(-12px) translateX(${smoothPos.x * -4}px)` }}
          />
          <div 
            className="absolute right-6 w-5 h-10 bg-gradient-to-l from-[#d9d8e5] to-[#c2c1d3] dark:from-[#c5c3d4] dark:to-[#aba9b8] rounded-r-full shadow-sm"
            style={{ transform: `translateZ(-12px) translateX(${smoothPos.x * -4}px)` }}
          />

          {/* Main Facial Clay Head Sculpture (Beautiful gradients, bezel edges, high inner shadow) */}
          <div className="relative w-44 h-48 bg-gradient-to-b from-[#f2f1fa] via-[#e2e1f1] to-[#babac9] dark:from-[#dfddec] dark:via-[#cfcedf] dark:to-[#aba9b8] rounded-[72px] shadow-[inset_0_12px_15px_rgba(255,255,255,1),inset_0_-8px_16px_rgba(0,0,0,0.1),0_20px_40px_rgba(0,0,0,0.5)] border-t border-white/65 flex flex-col items-center justify-center">
            
            {/* Glasses container with parallax gaze shift */}
            <div 
              className="absolute top-16 flex items-center justify-between w-32 h-14 px-1.5 z-30 pointer-events-none transition-transform duration-75"
              style={{
                transform: `translate(${smoothPos.x * 12}px, ${smoothPos.y * 7}px) translateZ(25px)`,
                transformStyle: 'preserve-3d'
              }}
            >
              {/* Left Lens Grid */}
              <div className="relative w-[52px] h-[40px] bg-[#12101b]/20 backdrop-blur-[1px] border-[3px] border-[#1b1928] rounded-[14px] overflow-hidden flex items-center justify-center shadow-md">
                {/* Parallax dynamic glass glare reflect */}
                <div 
                  className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent w-[100px] h-[100px]"
                  style={{ transform: `translateX(${dynamicGlareOffset - 25}px) rotate(45deg)` }}
                />
              </div>

              {/* Glasses Bridge (Connecting middle connector) */}
              <div 
                className="w-4 h-[4px] bg-[#1b1928] absolute left-1/2 -translate-x-1/2 top-4 shadow-sm" 
                style={{ transform: 'translateZ(2px)' }}
              />

              {/* Right Lens Grid */}
              <div className="relative w-[52px] h-[40px] bg-[#12101b]/20 backdrop-blur-[1px] border-[3px] border-[#1b1928] rounded-[14px] overflow-hidden flex items-center justify-center shadow-md">
                <div 
                  className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent w-[100px] h-[100px]"
                  style={{ transform: `translateX(${dynamicGlareOffset - 25}px) rotate(45deg)` }}
                />
              </div>
            </div>

            {/* Dual Eyes and Pupils */}
            <div 
              className="flex justify-between w-26 mt-14 px-0.5 z-20 transition-transform duration-75"
              style={{
                transform: `translate(${smoothPos.x * 10}px, ${smoothPos.y * 6}px) translateZ(12px)`
              }}
            >
              {/* Left Eye */}
              <div className="relative w-9 h-9 bg-white rounded-full overflow-hidden shadow-[inset_0_4px_8px_rgba(0,0,0,0.18),0_2px_4px_rgba(0,0,0,0.1)] border border-[#bebdd1] flex items-center justify-center">
                {/* Iris/Pupil Orb (glowing violet lens) */}
                <div 
                  className="w-5 h-5 rounded-full bg-gradient-to-tr from-[#6348eb] to-accent flex items-center justify-center p-0.5 transition-transform duration-75"
                  style={{
                    transform: `translate(${smoothPos.x * 5}px, ${smoothPos.y * 4}px)`
                  }}
                >
                  <div className="w-3.5 h-3.5 rounded-full bg-[#111018] flex items-center justify-center relative shadow-inner">
                    {/* Tiny responsive gloss specular white spot */}
                    <div className="w-1.5 h-1.5 rounded-full bg-white opacity-95 absolute top-0.5 left-0.5" />
                    <div className="w-0.5 h-0.5 rounded-full bg-white opacity-70 absolute bottom-0.5 right-0.5" />
                  </div>
                </div>

                {/* Eyelid piece representing organic blinks */}
                <div 
                  className="absolute top-0 left-0 right-0 bg-[#b6b5c5] dark:bg-[#9a99a8] border-b border-[#9c9ba9] transition-all duration-100 ease-out"
                  style={{ height: isBlinking ? '100%' : '0%' }}
                />
              </div>

              {/* Right Eye */}
              <div className="relative w-9 h-9 bg-white rounded-full overflow-hidden shadow-[inset_0_4px_8px_rgba(0,0,0,0.18),0_2px_4px_rgba(0,0,0,0.1)] border border-[#bebdd1] flex items-center justify-center">
                <div 
                  className="w-5 h-5 rounded-full bg-gradient-to-tr from-[#6348eb] to-accent flex items-center justify-center p-0.5 transition-transform duration-75"
                  style={{
                    transform: `translate(${smoothPos.x * 5}px, ${smoothPos.y * 4}px)`
                  }}
                >
                  <div className="w-3.5 h-3.5 rounded-full bg-[#111018] flex items-center justify-center relative shadow-inner">
                    <div className="w-1.5 h-1.5 rounded-full bg-white opacity-95 absolute top-0.5 left-0.5" />
                    <div className="w-0.5 h-0.5 rounded-full bg-white opacity-70 absolute bottom-0.5 right-0.5" />
                  </div>
                </div>

                {/* Blinking Eyelid */}
                <div 
                  className="absolute top-0 left-0 right-0 bg-[#b6b5c5] dark:bg-[#9a99a8] border-b border-[#9c9ba9] transition-all duration-100 ease-out"
                  style={{ height: isBlinking ? '100%' : '0%' }}
                />
              </div>
            </div>

            {/* EYEBROWS (Sway and tilt adaptively) */}
            <div 
              className="absolute top-14 flex justify-between w-[112px] px-1 z-35 pointer-events-none transition-transform duration-75"
              style={{
                transform: `translate(${smoothPos.x * 11}px, ${smoothPos.y * 7}px) translateZ(28px)`
              }}
            >
              <div 
                className="w-7 h-2 bg-[#1b1a23] rounded-full shadow-sm transition-transform duration-200" 
                style={{ transform: clickReaction ? 'translateY(-2px) rotate(-8deg)' : 'rotate(-2deg)' }}
              />
              <div 
                className="w-7 h-2 bg-[#1b1a23] rounded-full shadow-sm transition-transform duration-200" 
                style={{ transform: clickReaction ? 'translateY(-2px) rotate(8deg)' : 'rotate(2deg)' }}
              />
            </div>

            {/* Nose */}
            <div 
              className="w-4 h-6.5 bg-gradient-to-b from-[#fbfbfe] to-[#cfcee3] dark:from-[#e7e6f3] dark:to-[#bebdd0] rounded-full shadow-md mt-1.5 z-25 border-b border-[#9997b6] transition-transform duration-75"
              style={{
                transform: `translate(${smoothPos.x * 13}px, ${smoothPos.y * 8}px) translateZ(30px)`
              }}
            />

            {/* Mouth */}
            <div 
              className="mt-4 z-20 transition-transform duration-75"
              style={{
                transform: `translate(${smoothPos.x * 12}px, ${smoothPos.y * 8}px) translateZ(20px)`
              }}
            >
              {clickReaction ? (
                <div className="w-7 h-3 bg-[#78142a] rounded-b-full border-t-2 border-[#121016] shadow-inner scale-110" />
              ) : (
                <svg width="24" height="8" viewBox="0 0 24 8" fill="none">
                  <path d="M3 1.5C6.5 5 17.5 5 21 1.5" stroke="#484656" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              )}
            </div>

            {/* ROSY ACTIVE CHEEKS (Lights up when mouse is near or on click) */}
            <div 
              className="absolute top-26 flex justify-between w-32 px-1 z-15 pointer-events-none transition-transform duration-75"
              style={{
                transform: `translate(${smoothPos.x * 14}px, ${smoothPos.y * 10}px) translateZ(8px)`
              }}
            >
              <div 
                className={`w-6 h-3 rounded-full blur-[3px] transition-all duration-500 bg-primary/20 ${clickReaction ? 'bg-accent/40 scale-125' : ''}`}
              />
              <div 
                className={`w-6 h-3 rounded-full blur-[3px] transition-all duration-500 bg-primary/20 ${clickReaction ? 'bg-accent/40 scale-125' : ''}`}
              />
            </div>

            {/* Hair cap */}
            <div 
              className="absolute -top-3 left-0 right-0 h-28 z-40 pointer-events-none transition-transform duration-75"
              style={{
                transform: `translate(${smoothPos.x * 8}px, ${smoothPos.y * 5}px) translateZ(32px)`,
                transformStyle: 'preserve-3d'
              }}
            >
              <div className="relative w-full h-full">
                {/* Main front cap */}
                <div className="absolute top-1 left-[6%] w-[88%] h-13 bg-gradient-to-b from-[#20202e] to-[#0e0d12] rounded-t-[48px] rounded-b-[14px] shadow-md border-b border-black/30" />
                
                {/* Left flowing spike locks */}
                <div 
                  className="absolute top-7 left-[8%] w-11 h-9 bg-[#0e0d12] rounded-br-[22px] transform -rotate-[16deg] shadow-sm border-r border-[#2a2936]/30" 
                  style={{ transform: 'translateZ(2px) rotate(-16deg)' }}
                />
                
                {/* Center jagged lock cluster */}
                <div 
                  className="absolute top-6 left-[38%] w-10.5 h-7 bg-gradient-to-b from-[#1c1c28] to-[#0a090d] rounded-b-[15px] transform rotate-[10deg] shadow-sm border-b border-[#2d2c3e]/30"
                  style={{ transform: 'translateZ(3px) rotate(10deg)' }}
                />

                {/* Right sweeping sideburn pieces */}
                <div 
                  className="absolute top-7 right-[8%] w-13 h-11 bg-[#0e0d12] rounded-bl-[28px] transform rotate-[16deg] shadow-sm border-l border-[#2a2936]/30"
                  style={{ transform: 'translateZ(2px) rotate(16deg)' }}
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
