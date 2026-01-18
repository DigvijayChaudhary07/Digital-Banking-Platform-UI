import React from 'react'
import 'remixicon/fonts/remixicon.css'
import HeroText from './HeroText'
import TwoCard from './TwoCard'

const LeftContent = () => {
  return (
   <div className='h-full flex flex-col justify-between '>
    <HeroText />
    <TwoCard />
    </div>

  )
}

export default LeftContent
