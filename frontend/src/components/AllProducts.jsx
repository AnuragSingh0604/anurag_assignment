import React, { useMemo,useContext, useState ,useEffect} from 'react';

import ProductCard from './ProductCard.jsx';
import ProductTable from './ProductTable.jsx'; 
import { ProductsContext } from '../context/ProductsContext.jsx';
import { useNavigate } from 'react-router-dom';


const AllProducts = ({ search }) => {
  const { products, loading ,actions} = useContext(ProductsContext);
  
  
  
  const [viewMode, setViewMode] = useState('grid'); 
  const [page, setPage] = useState(1);
const limit = 10;
  
   useEffect(() => {
    actions.
    fetchProducts(search);
    setPage(1);
  }, [search,viewMode]);
  const total = products.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
 const finalProducts = useMemo(() => {
    const start = (page - 1) * limit;
    return products.slice(start, start + limit);
  }, [products, page]);
 
  if ( !products || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading...</p>
        </div>
      </div>
    );
  }
else{
  
  return (
    <div className="min-h-screen bg-gray-50">
    
      
      
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            
              <h1 className="text-3xl font-bold text-gray-900">All Products</h1>
              
            
            
          
            <div className="flex gap-2 bg-gray-100 p-1 rounded-full">
               <button
      onClick={() => setViewMode('grid')}
      className={`px-4 py-2 rounded-full text-sm font-medium transition duration-150 ease-in-out ${
        viewMode === 'grid'
          ? 'bg-white text-blue-600 shadow-sm ring-2 ring-blue-500'
          : 'text-gray-600 hover:bg-gray-200 hover:text-gray-900'
      }`}
      aria-pressed={viewMode === 'grid'}
    >
    Card View
    </button>
              <button
      onClick={() => setViewMode('list')}
      className={`px-4 py-2 rounded-full text-sm font-medium transition duration-150 ease-in-out ${
        viewMode === 'list'
          ? 'bg-white text-blue-600 shadow-sm ring-2 ring-blue-500'
          : 'text-gray-600 hover:bg-gray-200 hover:text-gray-900'
      }`}
      aria-pressed={viewMode === 'list'}
    >
    List View
    </button>
            </div>
          </div>
        </div>
      

      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        { finalProducts.length === 0 ? (
          <div className="text-center py-12">
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">No products found</h3>
           
          </div>
        ) : (
          
         
          <>
            {viewMode === 'grid' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {finalProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

            {viewMode === 'list' && (
              <div className='flex flex-col gap-4 '> 
                
                <ProductTable products={finalProducts} />
                
                </div>
              
             
            )}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-sm text-gray-600">
                Showing{" "}
                <span className="font-medium">
                  {(page - 1) * limit + 1}
                </span>{" "}
                to{" "}
                <span className="font-medium">
                  {Math.min(page * limit, total)}
                </span>{" "}
                of <span className="font-medium">{total}</span> products
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-3 py-1 rounded border bg-white disabled:opacity-50"
                  aria-disabled={page === 1}
                >
                  Prev
                </button>

                
                <div className="flex items-center gap-1">
                  {generatePageNumbers(page, totalPages).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`px-3 py-1 rounded ${
                        p === page
                          ? "bg-blue-600 text-white shadow"
                          : "bg-white border"
                      }`}
                      aria-current={p === page ? "page" : undefined}
                    >
                      {p}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-3 py-1 rounded border bg-white disabled:opacity-50"
                  aria-disabled={page === totalPages}
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>
      
      

    </div>
  );
};
}
function generatePageNumbers(current, totalPages) {
  const maxButtons = 5;
  const pages = [];

  if (totalPages <= maxButtons) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
    return pages;
  }

  const half = Math.floor(maxButtons / 2);
  let start = Math.max(1, current - half);
  let end = Math.min(totalPages, current + half);

  
  if (current - half < 1) {
    end = Math.min(totalPages, end + (half - (current - 1)));
  }
  if (current + half > totalPages) {
    start = Math.max(1, start - (current + half - totalPages));
  }

  for (let i = start; i <= end; i++) pages.push(i);
  return pages;
}


export default AllProducts;