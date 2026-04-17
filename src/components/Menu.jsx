import React, { useRef, useState } from 'react'
import { sliderLists } from '../../constants/navbar'
const Menu = () => {
  const contentRef = useRef();
  const [currentIndex, setcurrentIndex] = useState([]);
  const totalCoctails = sliderLists.length;
  const goToSlide = (index) => {
    const newIndex = (index + totalCoctails) % totalCoctails;
    setcurrentIndex(newIndex);
  }

  const getCocktailsAt = (indexOffset) => {
    return sliderLists[(currentIndex + indexOffset + totalCoctails) % totalCoctails];
  }
  const currentCocktails = getCocktailsAt(0);
  const prevCocktails = getCocktailsAt(-1);
  const nextCocktails = getCocktailsAt(+1);
  return (
    <>
      <section className='radial-gradient relative w-full md:mt-40 mt-0 2xl:px-0 py-20 radial-gradient;'>

        <h2 className='text-center text-2xl my-2 '>cooktails Menu</h2>
        <nav className='flex justify-center gap-3 '>
          {
            (sliderLists.map((item, index) => {
              const isActive = index === currentIndex;
              return (
                <button
                  key={index}
                  className={`${isActive
                    ? 'py-3 cursor-pointer relative  after:content-[""] after:absolute after:h-[2px] after:bg-white-100 md:text-xl text-base after:bottom-0 after:left-0 after:w-full after:transition-all after:duration-300'
                    : 'py-3 cursor-pointer relative  after:content-[""] after:absolute after:w-0 after:h-[2px] after:bg-white-100 after:left-0 after:bottom-0 hover:after:w-full hover:after:transition-all after:duration-300'}
                    `} onClick={()=>{goToSlide(index)}}
                >
                  {item.name}
                </button>
              )
            }
            ))
          }
        </nav>
        <div className='arrow flex justify-between items-center  w-full px-5 absolute'>
          <button className='  text-white hover:text-yellow cursor-pointer transition-colors max-w-36' onClick={()=>goToSlide(currentIndex-1)}>
            <span>{prevCocktails}</span>
            <img src="/images/right-arrow.png" alt="right-arrow" />
          </button>
          <button className=' text-white hover:text-yellow cursor-pointer transition-colors max-w-36'>
            <span>rfg</span>
            <img src="/images/left-arrow.png" alt="left-arrow" />
          </button>
        </div>

        <div className=' px-5 flex justify-center'>
          <img src={currentCocktails.image} alt="" className='object-contain h-[60vh]' />
        </div>

        <div className='recipe px-5 flex flex-col : md:flex-row md:items-center md:justify-between  md:bottom-0  ' >
          <div ref={contentRef} className='info  md:absolute lg:-translate-y-20'>
            <p className='text-base py-2 '>Recipe for:</p>
            <p id='title' className='font-modern-negra font-extrabold text-2xl md:text-5xl text-amber-300'>{currentCocktails.name}</p>
          </div>
 
          <div className='details py-3 md:max-w-md md:absolute md:right-10 lg:-translate-y-20'>
            <h2 className='text-3xl md:text-5xl font-medium py-2'>{currentCocktails.title}</h2>
            <p className='text-base text-shadow-white '>{currentCocktails.description}</p>
          </div>

        </div>
      </section>
    </>
  )
}
export default Menu