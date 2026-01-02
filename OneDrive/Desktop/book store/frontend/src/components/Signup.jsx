import React, { use } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Login from "./login";
import { useForm } from "react-hook-form";
import axios from 'axios';
import { toast } from "react-hot-toast";

const Signup = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from?.pathname || "/";

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {
        const userInfo = {
            fullname : data.fullname,
            email : data.email,
            password : data.password

        };
        await axios
        .post("http://localhost:4001/user/signup", userInfo)
        .then((res)=>{
            console.log(res.data)
            if (res.data) {
                toast.success("succesfully signup")
                navigate(from, { replace: true });
                // document.getElementById("my_modal_3").close()
                // window.location.reload();
                
            }
            localStorage.setItem("users", JSON.stringify(res.data.user))
            window.location.reload();
        })
        .catch((err)=>{
            if (err.response) {
                 console.log("error", err)
                 toast.error("Error: " + err.response.data.message)
            }
        })
        

    };

    return (
        <div className="flex h-screen justify-center items-center">
            <dialog className="modal modal-open">
                <div className="modal-box w-[400px]">
                    <form onSubmit={handleSubmit(onSubmit)}>

                        <Link
                            to="/"
                            onClick={() => document.getElementById("my_modal_3").close()}
                            className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
                        >
                            ✕
                        </Link>

                        <h3 className="font-bold text-lg">Signup</h3>

                        <div className="mt-4 space-y-2">
                            <span>Name</span>
                            <input
                                type="text"
                                placeholder="Enter your full name"
                                className="w-full px-3 py-1 border rounded-md outline-none"
                                {...register("fullname", { required: true })}
                            />
                            {errors.name && (
                                <p className="text-red-500 text-sm">
                                    Name is required
                                </p>
                            )}
                        </div>

                        <div className="mt-4 space-y-2">
                            <span>Email</span>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full px-3 py-1 border rounded-md outline-none"
                                {...register("email", { required: true })}
                            />
                            {errors.email && (
                                <p className="text-red-500 text-sm">
                                    Email is required
                                </p>
                            )}
                        </div>

                        <div className="mt-4 space-y-2">
                            <span>Password</span>
                            <input
                                type="password"
                                placeholder="Enter your password"
                                className="w-full px-3 py-1 border rounded-md outline-none"
                                {...register("password", { required: true })}
                            />
                            {errors.password && (
                                <p className="text-red-500 text-sm">
                                    Passsword is required
                                </p>
                            )}
                        </div>

                        <div className="flex justify-between items-center mt-6">
                            <button className="bg-black text-white px-4 py-1 rounded-md hover:bg-stone-600">
                                Signup
                            </button>

                            <p className="">
                                Have account?{" "}
                                <button onClick={() => document.getElementById("my_modal_3").showModal()} className="underline text-blue-700 cursor-pointer">
                                    Login
                                </button>
                                <Login />
                            </p>
                        </div>
                    </form>

                </div>
            </dialog>

        </div>
    );
};

export default Signup;
