import React from 'react'
import Book from "../assets/Banner.png"

const Bookmark = () => {
  return (
    <>
      <div className='max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row relative'>
        <div className='w-full md:w-1/2 md:mt-32 mt-10 order-2 md:order-1' >
          <div className='space-y-12'>
            <h1 className='text-3xl font-bold'> Hellow Welcomes heare to learn somthing {" "}
              <span className='text-pink-400'>New everyday!!</span> </h1>
            <p className='text-xl'>Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Dolor, et totam. Tempora amet atque expedita, quae corrupti
              totam sed pariatur corporis at veniam est voluptas animi!</p>
            <label className="input validator outline-none">
              <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </g>
              </svg>
              <input type="email" placeholder="mail@site.com" required />
            </label>
          </div>
          <button className="btn btn-outline btn-secondary bg-pink-500 px-3 py-2 mt-6 cursor-pointer rounded-md hover:bg-pink-700 text-white ">Secondary</button>
        </div>
        <div className='w-full md:w-1/2 mt-10 order-1  md:order-2'>
          <img src={Book} alt="Books" className='w-full h-full ml-6 md:w-[500px] md:mx-auto object-contain' />
        </div>

      </div>
    </>
  )
}

export default Bookmark
