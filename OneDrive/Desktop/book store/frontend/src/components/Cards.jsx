import React from 'react'

const Cards = ({ item }) => {


    return (
        <>
            <div className='mt-4 my-3 p-4'>
                <div className="card bg-base-100 w-80 shadow-lg shadow-slate-400 mx-auto hover:scale-105 duration-200">
                    <figure>
                        <img
                            src={item.img}
                            alt="Shoes" />
                    </figure>
                    <div className="card-body shadow-md bg-base-300">
                        <h2 className="card-title"> 
                            {item.name}
                            <div className="badge badge-secondary">{item.category}</div>
                        </h2>
                        <p>{item.title}</p>
                        <div className="card-actions  justify-between">
                            <div className="badge badge-outline bg-black text-white hover:bg-stone-600 duration-300">${item.price}</div>
                            <div className="badge badge-outline duration-200 bg-pink-500 text-white hover:bg-pink-700 cursor-pointer rounded-md">Buy Now</div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Cards
