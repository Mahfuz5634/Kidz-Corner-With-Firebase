import React from "react";

const fakeOrders = [
  { id: 1, product: "Remote Car", qty: 1, price: 500, status: "Delivered", date: "2025-10-23" },
  { id: 2, product: "Soft Teddy Bear", qty: 2, price: 300, status: "Pending", date: "2025-10-22" },
  { id: 3, product: "Lego Set", qty: 1, price: 1200, status: "Delivered", date: "2025-10-21" },
  { id: 4, product: "Puzzle Cube", qty: 3, price: 150, status: "Cancelled", date: "2025-10-20" },
];

const OrderHistory = () => {
  return (
    <div className="min-h-screen container mx-auto p-6">
        <title>Kidz-Corner-History</title>
      <h1 className="text-3xl font-bold text-[#239EAB] mb-6 text-center">Order History</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg shadow-lg">
          <thead className="bg-[#239EAB] text-white">
            <tr>
              <th className="py-2 px-4">Order ID</th>
              <th className="py-2 px-4">Product</th>
              <th className="py-2 px-4">Qty</th>
              <th className="py-2 px-4">Price</th>
              <th className="py-2 px-4">Status</th>
              <th className="py-2 px-4">Date</th>
            </tr>
          </thead>
          <tbody>
            {fakeOrders.map((order) => (
              <tr key={order.id} className="text-center border-b">
                <td className="py-2 px-4">{order.id}</td>
                <td className="py-2 px-4">{order.product}</td>
                <td className="py-2 px-4">{order.qty}</td>
                <td className="py-2 px-4">{order.price} BDT</td>
                <td className={`py-2 px-4 font-semibold ${order.status === "Delivered" ? "text-green-600" : order.status === "Pending" ? "text-yellow-500" : "text-red-500"}`}>
                  {order.status}
                </td>
                <td className="py-2 px-4">{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderHistory;
