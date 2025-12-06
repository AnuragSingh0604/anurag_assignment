import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
 
  const navigate = useNavigate();

  const formatPrice = (price) => {
    return `₹${price.toLocaleString('en-IN')}`;
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300">
     
      <div className="relative bg-gradient-to-br from-blue-50 to-purple-50 h-48 flex items-center justify-center">
        
       
        {!product.isActive && (
          <div className="absolute top-3 right-3 bg-red-500 text-white text-xs px-3 py-1 rounded-full font-medium">
            Inactive
          </div>
        )}
        
      </div>

     
      <div className="p-5">
     
        <div className="mb-2">
          <span className="inline-block bg-blue-50 text-blue-600 text-xs px-3 py-1 rounded-full font-medium">
            {product.category}
          </span>
        </div>

      
        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-1">
          {product.name}
        </h3>

      
        <p className="text-sm text-gray-600 mb-4 line-clamp-2 h-10">
          {product.description}
        </p>

      
        <div className="flex flex-wrap gap-1.5 mb-4">
          {product.tags.slice(0, 2).map((tag, index) => (
            <span
              key={index}
              className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded"
            >
              #{tag}
            </span>
          ))}
        </div>

       
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-2xl font-bold text-gray-900">
              {formatPrice(product.price)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">Stock</p>
            <p className={`text-sm font-semibold ${product.stock < 10 ? 'text-orange-600' : 'text-green-600'}`}>
              {product.stock} units
            </p>
          </div>
        </div>

       
        <div className="flex gap-2">
          <button className="flex-1 bg-blue-600 text-white text-sm px-4 py-2.5 rounded-full font-medium hover:bg-blue-700 transition shadow-sm">
            View Details
          </button>
          <button onClick ={ ()=>navigate(`/UpdateProduct/${product.id}`)} className="bg-gray-100 text-gray-700 text-sm px-4 py-2.5 rounded-full font-medium hover:bg-gray-200 transition">
            Edit
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;