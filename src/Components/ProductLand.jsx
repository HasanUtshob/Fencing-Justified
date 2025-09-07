import React from 'react';

const ProductLand = () => {
    // Simple product data structure
    const products = [
        {
            id: 1,
            name: "Antiqo Fence",
            price: "₹10,024.00 – ₹14,984.82",
            image: "https://i.ibb.co.com/4nHdCQH9/image-7.png"
        },
        {
            id: 2,
            name: "FGC RustFree Fencing Poles",
            price: "₹6,962.00",
            image: "https://i.ibb.co.com/5WF6RftJ/image-8.png"
        },
        {
            id: 3,
            name: "GI Poultry Mesh",
            price: "₹4,050.00 – ₹10,770.00",
            image: "https://i.ibb.co.com/V0cqRyP9/Group-424-1.png"
        },
        {
            id: 4,
            name: "JF Bluelink Mesh",
            price: "₹1,646.10 – ₹18,284.10",
            image: "https://i.ibb.co.com/bgsHpzvB/image-9.png"
        },
    ];
    return (
        <div className='max-w-7xl mx-auto px-4 py-12'>
            {/* Header */}
            <div className='text-left mb-8'>
                <h1 className='font-bold text-4xl text-gray-800 mb-4'>
                Landscape Products
                </h1>
            </div>

            {/* Products Grid */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
                {products.map((product) => (
                    <div 
                        key={product.id} 
                        className='bg-white border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow duration-200'
                    >
                        {/* Product Image */}
                        <div className='mb-4'>
                            <img 
                                src={product.image} 
                                alt={product.name}
                                className='w-full h-48 object-contain'
                            />
                        </div>

                        {/* Product Title */}
                        <h3 className='font-semibold text-lg text-gray-800 mb-2'>
                            {product.name}
                        </h3>

                        {/* Price */}
                        <p className='text-xl font-bold text-gray-900 mb-4'>
                            {product.price}
                        </p>

                        {/* Shop Now Button */}
                        <button className='bg-[#B0DD1D] hover:bg-[#B0DD1D] text-black text-sm py-2 px-4 rounded-full transition-colors duration-200'>
                            Shop Now
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductLand;
