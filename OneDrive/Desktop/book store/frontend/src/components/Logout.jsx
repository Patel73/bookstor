import React from 'react'
import { useAuth } from '../context/AuthProvider'
import toast from 'react-hot-toast'

const Logout = () => {

    const [authUser, setAuthUser] = useAuth()

    const handlelogout =()=>{
        try {
            setAuthUser(null)      // 🔴 CHANGE: pura user clear kiya
      localStorage.removeItem("users")

      toast.success("Logout successfully")
        } catch (error) {
            toast.error("Error: " + error.message)
        }
    }

  return (
    <>
      <div>
        <button className="bg-black text-white px-3 py-2 rounded-md hover:bg-stone-600 duration-300"
        onClick={handlelogout}>Logout</button>
      </div>
    </>
  )
}

export default Logout
