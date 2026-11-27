function CartSummary(props) {
  return (
    <div>
      <h1> Cart Summary {props.price}</h1>
      <hh2> Total Quantity: {props.quantity}</hh2>
      <button onClick={props.clearCart}> Clear Cart </button>
    </div>
  );
}

export default CartSummary;
