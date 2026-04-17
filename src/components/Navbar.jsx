import React , { useRef }from 'react'
import { links } from '../../constants/navbar.js';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
    const navRef = useRef(null);
    useGSAP(() => {
        const nav = navRef.current;
        // 1) Animate background on scroll
        gsap.fromTo(
        nav,
            {
                backgroundColor: "transparent"
                },
            {
            backgroundColor: "rgba(255,255,255,0.1)",
            duration: 0.5,
            ease: "power1.out",
            scrollTrigger: {
                trigger: document.body,
                start: "top top",
                end: "200px top",
                scrub: true,
                onEnter: () => nav.classList.add("backdrop-blur-md", "shadow-md"),
                onLeaveBack: () =>
                nav.classList.remove("backdrop-blur-md", "shadow-md"),
            },
            }
        );
    }
    )

return (
    <nav
        ref={navRef}
        className='fixed top-0 left-0 w-full z-[1000]  '>
        <div className='flex flex-col gap-4 md:flex-row md:justify-between md:items-center md:gap-0  max-w-6xl mx-auto px-6 md:px-8 py-2'>
            <div className='flex items-center justify-center gap-0.5 '>
                <img src="/images/logo.png"
                    alt="logo"
                    className='w-10 h-10'
                />
                <span className='w-[128px] h-[32px] pt-2'>Velvet Pour</span>

            </div>
            <div>
                <ul className='flex justify-center space-x-8 '>
                    {
                        links.map((item) =>(
                            <li key={item.id}>
                                {item.name}
                            </li>
                        )
                        )
                    }
                </ul>
            </div>
        </div>
    </nav>
)
}

export default Navbar