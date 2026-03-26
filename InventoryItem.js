function InventoryItem({ name, type, quantity = 0, price = 0 }) {
  const totalValue = quantity * price;

  return (
    <div>
      <h2>
        {name} ({type})
      </h2>

      <p>
        Quantity: {quantity} | Price: ${price.toFixed(2)}
      </p>

      {quantity < 5 && (
        <Message>⚠️ Low Stock! {quantity} remained.</Message>
      )}

      {totalValue > 1000 && (
        <Message>💰 High value - consider extra protection!</Message>
      )}
    </div>
  );
}