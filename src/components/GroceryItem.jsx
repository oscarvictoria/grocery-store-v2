function GroceryItem(props) {
  return (
    <div>
      <h2> {props.name} </h2>
      <p> {"$" + props.price} </p>
      <p> Quantity: {props.quantity} </p>
      <button onClick={() => props.handleIncrease(props.id)}> + </button>
    </div>
  );
}

export default GroceryItem;
