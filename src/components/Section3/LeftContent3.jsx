import React from 'react'

const LeftContent3 = () => {
  return (
    <div  className=' h-full flex flex-col justify-between w-1/2'>
      <div className='p-10'>
        <h1 className=' mb-7 text-6xl font-bold'>The <span className='bg-green-400 rounded-full p-2 tracking-tight   '>Opportunity</span></h1>
        <p className='text-xl font-medium text-gray-600 mt-10'>our deep exeperience in credit products, advanced<br /> proprietary payment and information technologies,<br /> and successful collaborations with XXX clients<br />globally position us to succeed.
        <br />
        <br />
        Combined with favorable market trends, we are<br /> confident in our ability to built a unique platform for<br /> SMEs in Lorem.</p>
        <div className='mt-20'>
           <button className='bg-gray-200 rounded-full tracking-widest  w-40 text-4xl mr-4'><i  class="ri-error-warning-fill"></i></button>
           <button className='bg-gray-200 rounded-full tracking-widest text-4xl'>
            <i className="ri-arrow-right-line"></i>
           </button>
        </div>
       

      </div>
      {/* <div className='flex justify-between'>
          
      </div> */}

      
    </div>
  )
}

export default LeftContent3
