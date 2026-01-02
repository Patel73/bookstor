import React, { useState } from 'react';
import Cards from "./Cards"; 
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import axios from 'axios'

;

const Cours = () => {
    const [book, setBook] = useState([]);
    
    useEffect(() => {
        const getbook = async ()=>{
            try {
                const res = await axios.get("http://localhost:4001/book");
                setBook(res.data)
                console.log(res)
            } catch (error) {
                console.log(error)
            }
        }
        getbook();
    }, []);

    return (
        <>
            <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
                <div className="mt-28 items-center justify-center text-center">
                    <h1 className="text-2xl md:text-4xl">
                        We're delighted to have you{" "}
                        <span className="text-pink-500">Here! :)</span>
                    </h1>

                    <p className="mt-6">
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Porro,
                        assumenda? Repellendus, iste corrupti? Tempore laudantium repellendus
                        accusamus accusantium sed architecto odio, nisi expedita quas quidem
                        nesciunt debitis dolore non aspernatur praesentium assumenda sint
                        quibusdam, perspiciatis, explicabo sequi fugiat amet animi eos aut.
                        Nobis quisquam reiciendis sunt quis sed magnam consequatur!
                    </p>
                    <Link to="/">
                    <button className="btn btn-outline btn-secondary bg-pink-500 px-3 py-2 mt-6 cursor-pointer rounded-md hover:bg-pink-700 ">Back</button>
                    </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
                    {
                        book.map((item) => (
                            <Cards item={item} key={item.id} />)
                        )
                    }
                </div>
            </div>
        </>
    )
}

export default Cours