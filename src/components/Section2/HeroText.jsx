import React from 'react'


const HeroText = () => {
  return (
     <div className='flex-col justify-between h-1/2 p-8  bg-white '>
        <div>
            <h1  className=' mb-7 text-6xl font-bold'>E-com market is expexted<br /> to exceed <span className='bg-green-400 rounded-full text-4xl p-3 '>$300B</span> in 2027</h1>
        </div>
        <div className='flex gap-9'>
            <button className=' text-5xl'><i class="ri-flashlight-line"></i></button>
            <p className=''>in india MSME contribution to eTailing sales<br /> is expected to grow between 60-70% 
            <br />annually to reach USD50Bn by FY 2027</p>
        </div>
      
    </div>
  )
}

export default HeroText
