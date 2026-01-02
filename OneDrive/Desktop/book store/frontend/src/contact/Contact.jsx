import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import Navbar from '../components/navbar';
import Footer from '../components/Footer';
import { useEffect } from 'react';

const Contact = () => {
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm();

    const onSubmit = async (data) => {
        setIsLoading(true);
        setMessage('');
        try {
            const response = await fetch('http://localhost:4001/contact/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });
            const result = await response.json();
            if (response.ok) {
                setMessage('Message sent successfully!');
                reset(); // Clear the form
            } else {
                setMessage(result.message || 'Failed to send message.');
            }
        } catch (error) {
            setMessage('An error occurred. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

   

    return (
        <>
            <Navbar />
            <div className="min-h-screen flex justify-center items-center py-12">
                <div className="w-full max-w-md">
                    <h1 className="text-3xl font-bold text-center mb-6">Contact Us</h1>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium ">Name</label>
                            <input
                                type="text"
                                placeholder="Enter your name"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
                                {...register("name", { required: true })}
                            />
                            {errors.name && (
                                <p className="text-red-500 text-sm mt-1">Name is required</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium ">Email</label>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
                                {...register("email", { required: true })}
                            />
                            {errors.email && (
                                <p className="text-red-500 text-sm mt-1">Email is required</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium ">Message</label>
                            <textarea
                                placeholder="Enter your message"
                                rows="4"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
                                {...register("message", { required: true })}
                            />
                            {errors.message && (
                                <p className="text-red-500 text-sm mt-1">Message is required</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-pink-500 text-white py-2 px-4 rounded-md hover:bg-pink-700 transition duration-200"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Sending...' : 'Submit'}
                        </button>
                    </form>
                    {message && (
                        <p className={`text-sm mt-4 ${message.includes('successfully') ? 'text-green-500' : 'text-red-500'}`}>
                            {message}
                        </p>
                    )}
                </div>
            </div>
            <Footer />
        </>
    );
};

export default Contact;
