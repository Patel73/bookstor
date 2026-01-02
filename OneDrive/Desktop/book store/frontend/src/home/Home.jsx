import React from 'react'
import Navbar from "../components/navbar"
import Bookmark from '../components/Bookmark'
import Footer from '../components/Footer'
import Freebook from '../components/Freebook'



const Home = () => {
  return (
    <>
    <Navbar/>
    <Bookmark/>
    <Freebook/>
    <Footer/>
    </>
  )
}

export default Home