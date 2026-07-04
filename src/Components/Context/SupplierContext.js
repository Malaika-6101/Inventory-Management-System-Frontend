import { createContext, useContext, useState, useEffect } from "react";

const SupplierContext = createContext();

export const SupplierProvider = ({ children }) => {
  const [suppliers, setSuppliers] = useState(() => {
    const saved = localStorage.getItem("suppliers");
    return saved ? JSON.parse(saved) : [];
  });

  // Save to localStorage whenever suppliers change
  useEffect(() => {
    localStorage.setItem("suppliers", JSON.stringify(suppliers));
  }, [suppliers]);

  // Generate Auto Supplier ID  
  const generateSupplierId = () => {
    return "SUP-" + Math.floor(100000 + Math.random() * 900000); // ex: SUP-123456
  };

  // ⭐ ADD SUPPLIER
  const addSupplier = (supplier) => {
    setSuppliers([...suppliers, supplier]);
  };

  const deleteSupplier = (id) => {
    const updated = suppliers.filter((s) => s.supplierId !== id);
    setSuppliers(updated);
    localStorage.setItem("suppliers", JSON.stringify(updated));
  };


 // Edit Supplier by ID
  const editSupplier = (id, newSupplier) => {
    const updated = suppliers.map((s) => (s.supplierId === id ? newSupplier : s));
    setSuppliers(updated);
    localStorage.setItem("suppliers", JSON.stringify(updated));
  };


  const value = {
    suppliers,
    addSupplier,
    deleteSupplier,
    editSupplier,
    generateSupplierId
  };

  return (
    <SupplierContext.Provider value={value}>
      {children}
    </SupplierContext.Provider>
  );
};

export const useSupplier = () => useContext(SupplierContext);
