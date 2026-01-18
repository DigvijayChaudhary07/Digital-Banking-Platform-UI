import React from 'react'

const TwoCard = () => {
  return (
    <div className=' h-1/2 p-10 flex gap-10  '>
        <div className=' bg-blue-400 text-white rounded-4xl ml-10 '>
            <h1 className=' text-5xl font-bold ml-10 mt-10'>26,7%</h1>
            <p className='text-shadow-2xs text-xl leading-relaxed text-white mb-14 ml-6 mt-5 mr-6'>Expexted annual growth <br /> of eCom market size</p>
        </div>
        <div className='bg-green-400 text-white rounded-4xl'>
            <h1 className='text-5xl font-bold ml-10 mt-10'>25%</h1>
            <p className='ml-6 mt-5 mr-6  text-shadow-2xs text-xl leading-relaxed text-white mb-14'>E-com share of the
                <br /> organized retail in 2020</p>
        </div>
      
    </div>
  )
}

export default TwoCard
