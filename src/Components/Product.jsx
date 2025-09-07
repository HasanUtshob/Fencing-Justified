import React from 'react';

const Product = () => {
    // Simple product data structure
    const products = [
        {
            id: 1,
            name: "JF Barbed Wire - 270 GSM",
            price: "₹4,995.00",
            image: "https://i.ibb.co.com/YTpQpHsw/image-4.png"
        },
        {
            id: 2,
            name: "FGC RustFree Fencing Poles",
            price: "₹499.00 – ₹1,589.00",
            image: "https://i.ibb.co.com/3yWFCPhD/image-5.png"
        },
        {
            id: 3,
            name: "GI Poultry Mesh",
            price: "₹1,260.00 – ₹10,750.00",
            image: "https://i.ibb.co.com/8DWnJBg6/Group-424.png"
        },
        {
            id: 4,
            name: "JF Bluelink Mesh",
            price: "₹3,067.50 – ₹6,362.50",
            image: "https://i.ibb.co.com/Hcf5bZx/image-6.png"
        },
    ];

    return (
        <div className='max-w-7xl mx-auto px-4 py-12'>
            {/* Header */}
            <div className='text-left mb-8'>
                <h1 className='font-bold text-4xl text-gray-800 mb-4'>
                    Agricultural Products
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
                        <button className='bg-[#B0DD1D] hover:bg-white text-black text-sm py-2 px-4 rounded-full transition-colors duration-200'>
                            Shop Now
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Product;
