import React, { useContext, useState } from 'react';
import { toast } from 'react-toastify';
import { ProductsContext } from '../context/ProductsContext.jsx';
import { useNavigate } from 'react-router-dom';


const AddProductForm = () => {
    const {actions}=useContext(ProductsContext);
    const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    stock: '',
    description: '',
    tags: ''
  });

 const [isSubmitting, setIsSubmitting] = useState(false);
   const categories = [
    'Electronics',
    'Furniture',
    'Kitchen',
    'Sports',
    'Fashion',
    'Home'
  ];

const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
   
   
  };

  
  const handleSubmit = async () => {
    
    setIsSubmitting(true);
   const productData = {
      name: formData.name.trim(),
      price: Number(formData.price),
      category: formData.category,
      stock: formData.stock ? Number(formData.stock) : 0,
      description: formData.description.trim() || `A great ${formData.category.toLowerCase()} product`,
      tags: formData.tags 
        ? formData.tags.split(',').map(tag => tag.trim().toLowerCase()).filter(tag => tag)
        : [formData.category.toLowerCase(), 'new']
    };

    try {
      
     const result = await actions.addProduct(productData);
     
      
     if(result && result.success){

      setFormData({
        name: '',
        price: '',
        category: '',
        stock: '',
        description: '',
        tags: ''
      });
        navigate('/');
    }
      
    } catch (error) {
        console.error(error);
      
    } finally {
      setIsSubmitting(false);
    }
  };

 
  const handleReset = () => {
    setFormData({
      name: '',
      price: '',
      category: '',
      stock: '',
      description: '',
      tags: ''
    });
   
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      

      <div className="max-w-2xl mx-auto">
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Add New Product</h1>
         </div>
<div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sm:p-8">
         
          <div className="mb-6">
            <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
              Product Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Wireless Mouse"
              required
              className="w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 transition 
              "
            />
            </div>

          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
           
            <div>
              <label htmlFor="price" className="block text-sm font-semibold text-gray-700 mb-2">
                Price (₹) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="799"
                min="0"
                step="0.01"
                required
                className='w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 transition'
                  
              />
            
            </div>

           
            <div>
              <label htmlFor="stock" className="block text-sm font-semibold text-gray-700 mb-2">
                Stock Quantity
              </label>
              <input
                type="number"
                id="stock"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                placeholder="25"
                min="0"
                className='w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 transition'
                  
              />
             
            </div>
          </div>

          
          <div className="mb-6">
            <label htmlFor="category" className="block text-sm font-semibold text-gray-700 mb-2">
              Category <span className="text-red-500">*</span>
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className='w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 transition '
                
              
            >
              <option value="">Select a category</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            
          </div>

          
          <div className="mb-6">
            <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-2">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter product description..."
              rows="4"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition resize-none"
            />
            <p className="mt-1.5 text-xs text-gray-500">Optional: Provide a detailed description of the product</p>
          </div>

          
          <div className="mb-8">
            <label htmlFor="tags" className="block text-sm font-semibold text-gray-700 mb-2">
              Tags
            </label>
            <input
              type="text"
              id="tags"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="wireless, accessories, mouse"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition"
            />
            <p className="mt-1.5 text-xs text-gray-500">Separate tags with commas (e.g., wireless, accessories, mouse)</p>
          </div>

         
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex-1 bg-blue-600 text-white text-sm px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="animate-spin">⏳</span> Adding Product...
                </span>
              ) : (
                'Add Product'
              )}
            </button>
            
            <button
              onClick={handleReset}
              disabled={isSubmitting}
              className="sm:w-32 bg-gray-100 text-gray-700 text-sm px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition disabled:opacity-50"
            >
              Reset
            </button>

            
          </div>
        </div>

       
      </div>
    </div>
  );
};

export default AddProductForm;