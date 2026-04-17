import React from 'react'
import { MdDone } from "react-icons/md";
import { featureLists ,goodLists} from '../../constants/navbar'
import { useMediaQuery } from 'react-responsive';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const Art = () => {

    const ismobile = useMediaQuery({ maxWidth: 767 });
    
    useGSAP(() => {
        const start = ismobile ? 'top 20%' : 'top top'
        
        const maskTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: '#art',
                start: start,
                end: 'bottm  bottom',
                scrub: 1.5,
                pin:true
            }
        })

        maskTimeline
            .to('.will-fade', { opacity:0, stagger: 0.2, ease: 'power1.inOut', })
            .to('.masked-img', { scale: 1.3, maskPosition: 'center', maskSize: '400%', duration: 1, ease: 'power1.inOut' })
            .to('.masked-content',{opacity:1, duration:1,ease:'power1.inOut', overwrite: 'auto', })
    })
  return (
      <>
          <div id="art"
              className='relative max-w-8xl px-10 mx-auto py-20 min-h-dvh h-full radial-gradient'
          >
                  <div>
                    <h2 className='font-modern-negra  text-8xl  md:text-[20vw] leading-none text-center text-[#505050] relative  will-fade'>
                        The Art
                      </h2>
                      <div className=' content  flex flex-col md:flex-row mt-40 md:mt-0 gap-10 md:justify-between '>
                          <ul className='space-y-2 will-fade'>
                              {featureLists.map((item, index)=> (
                                  <li key={index} className='flex gap-1 items-center'>
                                      <MdDone />
                                      {item}
                                </li>
                              ))}
                          </ul>
                          <div className='md:w-[50vw] w-full h-[45vh] md:h-[55vh]  absolute top-0 md:top-1/2  md:abs-center left-1/2 -translate-x-1/2 rounded-2xl'>
                              <img
                                  src="/public/images/under-img.jpg"
                                  alt="art-img"
                                  className='masked-img abs-center size-full object-contain px-0 rounded-xl shadow-2xl'
                              />
                          </div>
                          <ul className='space-y-2 will-fade'>
                              {featureLists.map((item, index)=> (
                                  <li key={index} className='flex gap-1 items-center'>
                                      <MdDone />
                                      {item}
                                </li>
                              ))}
                          </ul>
                      </div>
                      <div >
                              <h2 className='will-fade'>Sip-Worthy-Perfection</h2>
                              <div className='masked-content opacity-0 text-center mt-30' >
                                  <h3 className="text-2xl md:text-4xl">Made with craft,poured with passion</h3>
                                  <p className='text-lg'>This isn’t just a drink. It’s a carefully crafted moment made just for you.</p>
                              </div>
                          </div>
                  </div>
          </div>
      </>
  )
}

export default Art