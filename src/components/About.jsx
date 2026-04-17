import React from 'react'
import { FaStar } from "react-icons/fa6";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/all';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(SplitText,ScrollTrigger);
const About = () => {

   useGSAP(() => {
  document.fonts.ready.then(() => {
    const headingSplit = new SplitText("#about h2", { type: 'words' });

    const scrollTimeLine = gsap.timeline({
      scrollTrigger: {
        trigger: "#about",
        start: "top center",
      }
    });

    scrollTimeLine
      .from(headingSplit.words, {
        yPercent: 100,
        duration: 1.8,
        ease: 'expo.out',
        stagger: 0.05,
        opacity: 0,
      })
     .fromTo(
  '.grid-top div, .grid-bottom div',
  { opacity: 0, y: 30 },
  { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power2.out' }
  ,'-=0.9');
  });
});

  return (
      <>
          <section id="about" className='relative  pt-5'>
              <div className='flex md:flex-row flex-col md:justify-between  items-center lg:gap-60 md:gap-36 gap-3  max-w-7xl mx-auto pt-10 px-10'>
                  <div className='md:w-1/2 '>
                      <h2 className='md:text-5xl text-3xl text-center md:text-left font-modern-negra'>
                          Where every detail matters-from muddle to granish
                      </h2>
                  </div>
                  <div className='md:w-1/2 lg:pl-28'>
                      <p className='text-base text-center md:text-left'>
                          every cocktail we serve is a reffection of our obession with details-from the first muddle to the final garnish. there care is what turns a simple drink into somthing truly memorable.
                      </p>
                      <div className='mt-5  flex gap-5' >
                          <div className='w-1/2 border-r-2 border-gray-500'>
                              <div className='flex gap-1 mb-2'>
                                  <FaStar />
                                  <FaStar />
                                  <FaStar />
                                  <FaStar />
                              </div>
                              <span className=''>4.5/5</span>
                              <p className='text-shadow-neutral-400 text-[10px]'>more than +12000 customers</p>
                          </div>
                          <div className='w-1/2 '>
                              <div className='bg-gray-900 rounded-4xl px-5 py-2 flex '> 
                                  <img
                                      src="/images/profile1.png"
                                      alt="customar-1"
                                      className='rounded-full w-[50px] h-[50px] outline-1 outline-white -mr-2'
                                  />
                                  <img
                                      src="/images/profile2.png"
                                      alt="customar-1"
                                      className='rounded-full w-[50px] h-[50px] outline-1 outline-white -mr-3 z-1'
                                  />
                                  <img
                                      src="/images/profile3.png"
                                      alt="customar-1"
                                      className='rounded-full w-[50px] h-[50px] outline-1 outline-white -mr-2 z-1'
                                  />
                                   <img
                                      src="/images/profile4.png"
                                      alt="customar-1"
                                      className='rounded-full w-[50px] h-[50px] outline-1 outline-white -mr-2 z-1'
                                  />
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
              <div className='grid-top grid grid-cols-1 md:grid-cols-12 gap-4 pt-10 px-10 md:px-3'>
                  <div className='md:col-span-3 rounded-3xl overflow-hidden h-72 relative'>
                      <img
                          src="images/abt1.png"
                          alt=""
                          className='object-cover h-full w-full'
                      />
                  </div>
                  <div className='md:col-span-6  rounded-3xl overflow-hidden h-72 relative'>
                      <img
                          src="images/abt2.png"
                          alt=""
                          className='object-cover h-full w-full'
                      />
                  </div>
                  <div className='md:col-span-3  rounded-3xl overflow-hidden h-72 relative'>
                      <img
                          src="images/abt3.png"
                          alt=""
                          className='object-cover h-full w-full'
                      />
                  </div>
              </div>
                <div className='grid-bottom   grid grid-cols-1 md:grid-cols-12 gap-4 pt-10 px-10 md:px-3+'>
                  <div className='md:col-span-9 rounded-3xl overflow-hidden h-72 relative'>
                      <img
                          src="images/abt4.png"
                          alt=""
                          className='object-cover h-full w-full'
                      />
                  </div>
                  <div className='md:col-span-3  rounded-3xl overflow-hidden h-72 relative'>
                      <img
                          src="images/abt5.png"
                          alt=""
                          className='object-cover h-full w-full'
                      />
                  </div>
              </div>
          </section>
      </>
  )
}

export default About