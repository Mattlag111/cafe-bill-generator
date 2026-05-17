import { useMemo, useState } from "react";

export default function CafeBillGenerator() {
  const initialMenu = [
    { id: 1, name: "Espresso", price: 3.5 },
    { id: 2, name: "Cappuccino", price: 4.5 },
    { id: 3, name: "Latte", price: 5.0 },
    { id: 4, name: "Mocha", price: 5.5 },
    { id: 5, name: "Croissant", price: 3.0 },
  ];

  const [cart, setCart] = useState({});

  const updateQuantity = (item, change) => {
    setCart((prev) => {
      const qty = prev[item.id]?.quantity || 0;
      const newQty = qty + change;

      if (newQty <= 0) {
        const updated = { ...prev };
        delete updated[item.id];
        return updated;
      }

      return {
        ...prev,
        [item.id]: {
          ...item,
          quantity: newQty,
        },
      };
    });
  };

  const items = Object.values(cart);

  const subtotal = useMemo(() => {
    return items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }, [items]);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold mb-6">
        ☕ Cafe Bill Generator
      </h1>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-2xl font-semibold mb-4">Menu</h2>

          {initialMenu.map((item) => {
            const qty = cart[item.id]?.quantity || 0;

            return (
              <div
                key={item.id}
                className="flex justify-between items-center border-b py-4"
              >
                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  <p>£{item.price.toFixed(2)}</p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateQuantity(item, -1)}
                    className="bg-red-500 text-white w-8 h-8 rounded"
                  >
                    -
                  </button>

                  <span>{qty}</span>

                  <button
                    onClick={() => updateQuantity(item, 1)}
                    className="bg-green-500 text-white w-8 h-8 rounded"
                  >
                    +
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-2xl font-semibold mb-4">Bill</h2>

          {items.length === 0 ? (
            <p>No items selected.</p>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between py-2"
              >
                <span>
                  {item.name} × {item.quantity}
                </span>

                <span>
                  £{(item.quantity * item.price).toFixed(2)}
                </span>
              </div>
            ))
          )}

          <div className="border-t mt-4 pt-4 text-xl font-bold flex justify-between">
            <span>Total</span>
            <span>£{subtotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}