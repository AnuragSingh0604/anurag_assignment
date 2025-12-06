import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProductTable = ({ products }) => {
  
 
const navigate = useNavigate();
  const formatPrice = (price) => {
    return `₹${price.toLocaleString('en-IN')}`;
  };

  

  return (
    <div className="w-full bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
    
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">ID</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Product</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Category</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Price</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Stock</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Status</th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, index) => (
              <tr 
                key={product.id} 
                className={`border-b border-gray-100 hover:bg-gray-50 transition ${
                  index % 2 === 0 ? 'bg-white' : 'bg-gray-25'
                }`}
              >
              
                <td className="py-4 px-6">
                  <span className="text-sm font-medium text-gray-900">#{product.id}</span>
                </td>

              
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-gray-500 truncate max-w-xs">
                        {product.description}
                      </p>
                      <div className="flex gap-1 mt-1">
                        {product.tags.slice(0, 3).map((tag, idx) => (
                          <span key={idx} className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </td>

                
                <td className="py-4 px-6">
                  <span className="inline-block bg-blue-50 text-blue-600 text-xs px-3 py-1 rounded-full font-medium">
                    {product.category}
                  </span>
                </td>

               
                <td className="py-4 px-6">
                  <span className="text-sm font-bold text-gray-900">
                    {formatPrice(product.price)}
                  </span>
                </td>

                
                <td className="py-4 px-6">
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-semibold ${
                      product.stock < 10 ? 'text-orange-600' : 'text-green-600'
                    }`}>
                      {product.stock}
                    </span>
                    <span className="text-xs text-gray-500">units</span>
                  </div>
                  
                </td>

              
                <td className="py-4 px-6">
                  <span className={`inline-block text-xs px-3 py-1 rounded-full font-medium ${
                    product.isActive 
                      ? 'bg-green-50 text-green-600' 
                      : 'bg-red-50 text-red-600'
                  }`}>
                    {product.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>

               
                <td className="py-4 px-6">
                  <div className="flex gap-2">
                    <button className="bg-blue-600 text-white text-xs px-4 py-1.5 rounded-full font-medium hover:bg-blue-700 transition">
                      View
                    </button>
                    <button onClick ={ ()=>navigate(`/UpdateProduct/${product.id}`)} className="bg-gray-100 text-gray-700 text-xs px-4 py-1.5 rounded-full font-medium hover:bg-gray-200 transition">
                      Edit
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductTable;