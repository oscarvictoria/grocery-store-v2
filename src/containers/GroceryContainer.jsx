import React from "react";
import GroceryItem from "../components/GroceryItem";
import { useState } from "react";
import CartSummary from "../components/CartSummary";

function GroceryContainer() {
  const [groceries, setGroceries] = useState([
    {
      id: 1,
      name: "Bread",
      price: 3,
      quantity: 0,
    },
    {
      id: 2,
      name: "Eggs",
      price: 4,
      quantity: 0,
    },
    {
      id: 3,
      name: "Banana",
      price: 2,
      quantity: 0,
    },
    {
      id: 4,
      name: "Strawberry",
      price: 5,
      quantity: 0,
    },
  ]);

  let totalQuantity = 0;

  let totalPrice = 0;

  groceries.forEach((item) => {
    totalPrice += item.quantity * item.price;
    totalQuantity += item.quantity;
  });

  const handleIncrease = (id) => {
    setGroceries((prev) =>
      prev.map((item) => {
        if (id === item.id) {
          return {
            ...item,
            quantity: item.quantity + 1,
          };
        } else {
          return item;
        }
      }),
    );
  };

  const clearCart = () => {
    setGroceries((prev) =>
      prev.map((item) => {
        return {
          ...item,
          quantity: 0,
        };
      }),
    );
  };

  return (
    <div>
      <h1> Grocery Store </h1>

      {groceries.map((item) => {
        return (
          <GroceryItem
            key={item.id}
            name={item.name}
            price={item.price}
            quantity={item.quantity}
            id={item.id}
            handleIncrease={handleIncrease}
          />
        );
      })}

      <CartSummary
        quantity={totalQuantity}
        price={totalPrice}
        clearCart={clearCart}
      />
    </div>
  );
}

export default GroceryContainer;
