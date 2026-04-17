import { useGSAP } from '@gsap/react'
import { SplitText } from 'gsap/all'
import React, { useRef } from 'react'
import { useMediaQuery } from 'react-responsive' 
import gsap from 'gsap'
import { Timeline } from 'gsap/gsap-core';
import ScrollTrigger from 'gsap/ScrollTrigger';
gsap.registerPlugin(SplitText);
gsap.registerPlugin(ScrollTrigger);
const Hero = () => {
    const titleRef = useRef(null);
    const videoRef = useRef();
    const isMobile = useMediaQuery({maxWidth:767})
    
    useGSAP(() => {
        document.fonts.ready.then(() => {
            const heroSplit = new SplitText(titleRef.current, { type: 'chars,words' });
            const pragraphSplit = new SplitText(".subtitle", { type: 'lines' });
            gsap.from(heroSplit.chars, {
                yPercent: 100,
                duration: 1.8,
                ease: 'expo.out',
                stagger: 0.05,
            });
            gsap.from(pragraphSplit.lines, {
                opacity: 0,
                yPercent: 100,
                duration: 1.8,
                ease: "expo.out",
                stagger: 0.06,
                delay: 1,
            });

            gsap.timeline({
                scrollTrigger: {
                    trigger: "hero",
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                }
            })
                .to(".left-leaf ", { y: -400 }, 0)
                .to(".right-leaf", { y:100 }, 0)
            const startValue = isMobile ? "top 50%" : "center 40%";
	        const endValue = isMobile ? "120% top" : "bottom top";
            videoRef.current.onloadedmetadata = () => {
            const duration = videoRef.current.duration;

                gsap.to(videoRef.current, {
                    scrollTrigger: {
                    trigger: "video",
                    start: startValue,
                    end: endValue,
                    scrub: true,
                    pin: true,
                    },
                    currentTime: duration,
                    ease: "none",
                });
};
	
        });
    }, []);

return (
    < >
        <div className='relative h-screen'>
            <section
            id="hero"
            className='absolute   size-full  bg-[url(images/noise.png)] '
            >
                <h1 ref={titleRef} className='  title'>
                    Venti
                </h1>/
                <img
                    src='/images/hero-left-leaf.png'
                    alt='left-leaf'
                    className='left-leaf  absolute md:top-[20px] xl:top-[140px]  xl-[2] left-0 top-[470px] -left-[113] w-1/4 md:w-fit'
                />

                <img
                    src='/images/hero-right-leaf.png'
                    alt='left-leaf'
                    className='right-leaf -z-10 absolute top-[290px] md:top-[120px] xl:top-[10px] xl-[2] right-0   w-1/4 md:w-fit'
                />
                <div className='z-10 content flex md:justify-between md:items-center max-w-7xl mx-auto pt-10 px-10  text-white'>
                    <div className='  hidden md:block'>
                        <p className='text-base text-white font-medium'>Cool.</p>
                        <p  className='subtitle font-modern-negra text-[#E7D393] text-5xl'>Sip the Spirit <br/>of Summer</p>
                    </div>
                    <div  className=' subtitle md:w-2/5 lg:px-2 text-center w-full top-[290px] '>
                        <p className=' text-base md:text-lg'>Every cocktail on our menu is a blend of premium ingredients, creative flair, and timeless recipes — designed to delight your senses. </p>
                    </div>
                </div>
                 
            </section>
             <div className= 'inset-0 absolute vedio w-full md:h-[80%] h-1/2  bottom-0 left-0  object-cover object-bottom md:object-contain'>
                <video
                    ref={videoRef}
                    src="/videos/input.mp4"
                    muted
                    playsInline
                    preload="auto"
                    
                    />
            </div>
          
        </div>
    </>
)
}

export default Hero