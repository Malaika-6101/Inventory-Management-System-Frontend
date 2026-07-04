import { createContext, useState } from "react";

export const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState(
    JSON.parse(localStorage.getItem("orders")) || []
  );

  const addOrder = (order) => {
    const updated = [...orders, order];
    setOrders(updated);
    localStorage.setItem("orders", JSON.stringify(updated));
  };

  const generateOrderId = () => {
  const number = orders.length + 1;
  return "ORD-" + String(number).padStart(3, "0");
};

  // ⭐ DELETE ORDER (by index)
  const deleteOrder = (index) => {
    const updated = orders.filter((_, i) => i !== index);
    setOrders(updated);
    localStorage.setItem("orders", JSON.stringify(updated));
  };

  // ⭐ EDIT ORDER (replace order at index)
  const editOrder = (index, newOrder) => {
    const updated = [...orders];
    updated[index] = newOrder;
    setOrders(updated);
    localStorage.setItem("orders", JSON.stringify(updated));
  };

  return (
    <OrderContext.Provider value={{ orders, addOrder, deleteOrder, editOrder,generateOrderId }}>
      {children}
    </OrderContext.Provider>
  );
};
