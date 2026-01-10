import React from 'react'
import Image from 'next/image'

const DayForecast = () => {
  return (
    <div className=' flex flex-col items-center bg-gray-500 w-30 text-amber-50 rounded-3xl border-3 border-amber-400'>
      <div className='border-b-1 border-white w-full'> <h1 className='text-center'>Today</h1> </div>
      <Image
        className="dark:invert"
        src="/dark.png"
        alt="Next.js logo"
        width={100}
        height={100}
        priority
       />
       <p className='text-xs font-light'>Rainy</p>
       <p className='text-3xl font-semibold'>10 °C</p>
    </div>
  )
}

export default DayForecast

