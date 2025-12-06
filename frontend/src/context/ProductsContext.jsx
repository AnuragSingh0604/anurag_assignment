import { createContext, useEffect, useState, useCallback } from "react";
import ProductService from "../Products.js";
import { toast } from "react-toastify";


export const ProductsContext = createContext({
  products: [],
  loading: false,
  actions: {
    fetchProducts: () => {},
    addProduct: () => {},
    updateProduct: () => {},
   
},
});

export const ProductsProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

 
  const productAsyncAction = useCallback(async (action) => {
    setLoading(true);
    try {
      
      const result = await action();
      return result;
    } catch (error) {
      
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  

  const fetchProducts = useCallback(
    async (search) => {
      try{
     
      const query = typeof search === "string" ? search.trim().toLowerCase() : "";

      
      const result= await productAsyncAction(
        () => ProductService.getProducts()
        
      );
     

      if (!result) {
       
        return null;
      }

      if (!Array.isArray(result.data)) {
        toast.error("Invalid data format received ");
        return null;
      }

     
      if (!query) {
        setProducts(result.data);
        return result.data;
      }

      
      const filtered = result.data.filter((p) =>
        typeof p.name === "string" && p.name.toLowerCase().includes(query)
      );

      setProducts(filtered);
      return filtered;
    }catch(error){
      toast.error("Failed to fetch products.");
    }   },
    [productAsyncAction]
  );

 

 

  const addProduct = useCallback(async (productData) => {
    try{
    const result = await productAsyncAction(
      () => ProductService.addProduct(productData)
      
    );
    

    if (result.success) {
      toast.success(result.message || "Product added successfully.");
      setProducts((prev) => [...prev, result.data]);
     
    }
   
    return result;
    
  }catch(e){
     
    toast.error(e.message || "Failed to add product.");
  }}, [productAsyncAction]);

  

  const updateProduct = useCallback(async (id, updates) => {
    try{
    const result = await productAsyncAction(
      () => ProductService.updateProduct(id, updates)
      
    );
    const { data } = result;
    if (data && data.id) {
      setProducts((prev) =>
       
        prev.map((p) => (p.id === id ? data : p))
      );
      toast.success(result.message || "Product updated successfully.");
    }
      return data;
    }
catch(e){
    toast.error(e.message || "Failed to update product.");
}}, [productAsyncAction]);


  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]); 


  
  const actions = {
    fetchProducts,
    
    addProduct,
    updateProduct,
    
  };

  return (
    <ProductsContext.Provider
      value={{
        products,
        loading,
        actions, 
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
};


