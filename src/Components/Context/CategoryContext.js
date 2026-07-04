import { createContext, useState } from "react";

export const CategoryContext = createContext();

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState(() => {
    return JSON.parse(localStorage.getItem("categories")) || [];
  });

  const addCategory = (cat) => {
    const updated = [...categories, cat];
    setCategories(updated);
    localStorage.setItem("categories", JSON.stringify(updated));
  };


  const deleteCategory = (index) => {                     
    const updated = categories.filter((_, i) => i !== index);  
    setCategories(updated);                               
    localStorage.setItem("categories", JSON.stringify(updated)); 
  };
  
  
  const editCategory = (index, newName) => {     
    const updated = [...categories];             
    updated[index] = newName;                    
    setCategories(updated);                      
    localStorage.setItem("categories", JSON.stringify(updated)); 
  };

  return (
    <CategoryContext.Provider value={{ categories, addCategory,deleteCategory,editCategory }}>
      {children}
    </CategoryContext.Provider>
  );
};
