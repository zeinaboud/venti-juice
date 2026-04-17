import React from 'react'
import { cocktailLists } from '../../constants/navbar'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const Cocktails = () => {
    useGSAP(() => {
        const parallaxTimeLine = gsap.timeline({
            scrollTrigger: {
                trigger: "#cocktailLists",
                start: "top 50%",
                end: "bottom 80%",
                scrub:true,
            }
        })
        parallaxTimeLine.from(".cocktail-right-leaf", { x: -50 });
        parallaxTimeLine.from(".cocktail-left-leaf", { x: 50},0);
    })
  return (
      <>
          <div className='relative h-screen z-1000  '>
            <section id="cocktailLists text-white"
                  className='  pt-[100px] bg-[url(images/noise.png)] size-full '
              >
                  <img
                    src='/public/images/cocktail-right-leaf.png'
                    alt='leaf-right'
                    className='cocktail-right-leaf absolute right-0 bottom-0 w-[164px] h-[164px]'
                  />
                  <img
                    src='/public/images/cocktail-left-leaf.png'
                    alt='leaf-left'
                    className='cocktail-left-leaf absolute left-0 bottom-0 w-[164px] h-[164px]'
                />
                    <div className='flex justify-between md:items-center max-w-7xl mx-auto pt-10 px-10 '>
                        
                      <div className=' papular w-1/4  '>
                            <h2 className='py-2'>most popular cooktails</h2>
                          <ul>
                              {cocktailLists.map((item, index) => {
                                return (
                                    <li key={index}
                                    className='flex justify-between space-y-2'>
                                        <div>
                                            <h3>{item.name}</h3>
                                            <p>{item.country}/{item.details}</p>
                                        </div>
                                        <div>
                                            {item.price}
                                        </div>
                                </li>
                                )
                            })}
                            </ul>
                    </div>
                    <div className='love w-1/4'>
                        <h2 className='py-2'>most love cooktails</h2>
                        <ul>
                            {cocktailLists.map((item, index) => {
                                return (
                                    <li key={index}
                                    className='flex justify-between space-y-2'>
                                        <div>
                                            <h3>{item.name}</h3>
                                            <p>{item.country}/{item.details}</p>
                                        </div>
                                        <div>
                                            {item.price}
                                        </div>
                                </li>
                                )
                            })}
                        </ul>
                    </div>
                  </div>
                 

                  
            </section>
          </div>
      </>
  )
}

export default Cocktails