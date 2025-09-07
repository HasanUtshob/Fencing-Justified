import React, { useState } from 'react';
import Logo from "../assets/images/Logo.png"
import user from "../assets/images/user.svg"
import search from "../assets/images/search.svg"
import cart from "../assets/images/cart.png"
import { FaRegUser } from 'react-icons/fa';
import { CiSearch } from 'react-icons/ci';
import { GiHamburgerMenu } from 'react-icons/gi';
import { IoClose } from 'react-icons/io5';

const Navber = () => {
    const [open, setOpen] = useState(false);
    
    return (
        <>
            <nav className='w-full shadow-md relative bg-white'>
                {/* Mobile Header */}
                <div className='md:hidden flex items-center justify-between p-4 sm:p-5 relative'>
                    {/* Hamburger Menu Button */}
                    <button 
                        className='text-2xl z-50 relative p-2 min-w-[44px] min-h-[44px] flex items-center justify-center' 
                        onClick={() => setOpen(!open)}
                        aria-label="Toggle menu"
                    >
                        {open ? <IoClose /> : <GiHamburgerMenu />}
                    </button>
                    
                    {/* Mobile Logo */}
                    <div className='absolute left-1/2 top-0 transform -translate-x-1/2 z-10'>
                        <img src={Logo} alt="Logo" className='w-20 rounded-full shadow-md' />
                    </div>
                    
                    {/* Mobile Icons */}
                    <div className='flex items-center gap-2 sm:gap-3'>
                        <button className='p-2 min-w-[44px] min-h-[44px] flex items-center justify-center'>
                            <img src={search} alt="Search" className='w-5 h-5 cursor-pointer' />
                        </button>
                        <button className='p-2 min-w-[44px] min-h-[44px] flex items-center justify-center'>
                            <img src={cart} alt="Cart" className='w-5 h-5 cursor-pointer' />
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Overlay */}
                <div className={`md:hidden fixed inset-0 bg-transparent bg-opacity-50 z-40 transition-opacity duration-300 ${
                    open ? 'opacity-100 visible' : 'opacity-0 invisible'
                }`} onClick={() => setOpen(false)}>
                </div>

                {/* Mobile Menu */}
                <div className={`md:hidden fixed top-0 left-0 h-full w-4/5 max-w-sm bg-white z-50 transform transition-transform duration-300 ease-in-out shadow-lg ${
                    open ? 'translate-x-0' : '-translate-x-full'
                }`}>
                
                <div className='border-b py-4'> 
                <div className='flex justify-center'>
                    <img src={Logo} alt="Logo" className='w-16 sm:w-18 rounded-full shadow-md' />
                </div>
                </div>
                    <div className='p-4 sm:p-6 pt-5'>
                    
                        {/* Mobile Navigation Links */}
                        <ul className='flex flex-col gap-4 sm:gap-6 mb-6 sm:mb-8'>
                            <li><a href="#" className='text-base sm:text-lg font-medium hover:text-blue-600 transition-colors py-2 block min-h-[44px] flex items-center'>Home</a></li>
                            <li><a href="#" className='text-base sm:text-lg font-medium hover:text-blue-600 transition-colors py-2 block min-h-[44px] flex items-center'>Shop</a></li>
                            <li><a href="#" className='text-base sm:text-lg font-medium hover:text-blue-600 transition-colors py-2 block min-h-[44px] flex items-center'>Blog</a></li>
                            <li><a href="#" className='text-base sm:text-lg font-medium hover:text-blue-600 transition-colors py-2 block min-h-[44px] flex items-center'>Contact</a></li>
                        </ul>
                        
                        {/* Mobile User Actions */}
                        <div className='border-t pt-4 sm:pt-6'>
                            <div className=''>
                                <ul className='flex items-center gap-4 sm:gap-5 mb-4'>
                                    <li className='flex gap-2 items-center min-h-[44px]'>
                                        <img src={user} alt="User" className='w-5 h-5' />
                                        <span className='text-sm font-medium'>Login</span>
                                    </li>
                                    <li>
                                        <button className='p-2 min-w-[44px] min-h-[44px] flex items-center justify-center'>
                                            <img src={search} alt="Search" className='w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity' />
                                        </button>
                                    </li>
                                    <li>
                                        <button className='p-2 min-w-[44px] min-h-[44px] flex items-center justify-center'>
                                            <img src={cart} alt="Cart" className='w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity' />
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Desktop Navigation */}
                <div className='hidden md:w-10/12 md:mx-auto md:flex items-center justify-between px-4 lg:px-8 py-4 lg:py-5 relative'>
                    {/* Left Navigation */}
                    <div className='flex-1'>
                        <ul className='flex gap-4 lg:gap-8'>
                            <li><a href="#" className='font-medium hover:text-blue-600 transition-colors py-2 px-1'>Home</a></li>
                            <li><a href="#" className='font-medium hover:text-blue-600 transition-colors py-2 px-1'>Shop</a></li>
                            <li><a href="#" className='font-medium hover:text-blue-600 transition-colors py-2 px-1'>Blog</a></li>
                            <li><a href="#" className='font-medium hover:text-blue-600 transition-colors py-2 px-1'>Contact</a></li>
                        </ul>
                    </div>

                    {/* Center Logo */}
                    <div className='absolute left-1/2 top-0 transform -translate-x-1/2 z-10'>
                        <img src={Logo} alt="Logo" className='w-20 lg:w-20 xl:w-22 rounded-full shadow-md bg-white' />
                    </div>

                    {/* Right Actions */}
                    <div className='flex-1 flex justify-end'>
                        <ul className='flex items-center gap-4 lg:gap-6'>
                            <li className='flex items-center gap-2 cursor-pointer hover:text-blue-600 transition-colors py-2 px-1'>
                                <span className='text-sm font-medium'>Login</span>
                                <img src={user} alt="User" className='w-5 h-5' />
                            </li>
                            <li>
                                <button className='p-2 min-w-[44px] min-h-[44px] flex items-center justify-center'>
                                    <img src={search} alt="Search" className='w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity' />
                                </button>
                            </li>
                            <li>
                                <button className='p-2 min-w-[44px] min-h-[44px] flex items-center justify-center'>
                                    <img src={cart} alt="Cart" className='w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity' />
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navber;
