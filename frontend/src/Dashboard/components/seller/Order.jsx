
import { useState } from "react";
import "../../styles/Order.css";

function Orders() {
  const [orders, setOrders] = useState([
    {
      id: "ORD001",
      customer: "Rahul Sharma",
      product: "Wireless Headphones",
      date: "2026-11-25",
      amount: 1500,
      status: "Pending"
    },
    {
      id: "ORD002",
      customer: "Aman Kumar",
      product: "Sports Shoes",
      date: "2026-11-24",
      amount: 2200,
      status: "Confirmed"
    },
    {
      id: "ORD003",
      customer: "Priya Singh",
      product: "Wrist Watch",
      date: "2026-11-23",
      amount: 1800,
      status: "Delivered"
    },
    {
      id: "ORD004",
      customer: "Vikas Gupta",
      product: "Smartphone",
      date: "2026-11-22",
      amount: 15000,
      status: "Processing"
    }
  ]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  function updateStatus(id, newStatus) {
    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.id === id
          ? { ...order, status: newStatus }
          : order
      )
    );
  }

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || order.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="orders-page">

      <div className="orders-heading">
        <div>
          <h1>Orders Management</h1>
          <p>Manage and track your customer orders.</p>
        </div>

        <span>Total Orders: {orders.length}</span>
      </div>

      <div className="orders-summary">

        <div>
          <h3>{orders.length}</h3>
          <p>Total Orders</p>
        </div>

        <div>
          <h3>
            {orders.filter(o => o.status === "Pending").length}
          </h3>
          <p>Pending</p>
        </div>

        <div>
          <h3>
            {orders.filter(o => o.status === "Processing").length}
          </h3>
          <p>Processing</p>
        </div>

        <div>
          <h3>
            {orders.filter(o => o.status === "Delivered").length}
          </h3>
          <p>Delivered</p>
        </div>

      </div>

      <div className="orders-filters">

        <input
          type="text"
          placeholder="Search order ID or customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Orders</option>
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Processing">Processing</option>
          <option value="Shipped">Shipped</option>
          <option value="Delivered">Delivered</option>
          <option value="Cancelled">Cancelled</option>
        </select>

      </div>

      <div className="orders-table-wrapper">

        <table className="orders-table">

          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Update Status</th>
            </tr>
          </thead>

          <tbody>

            {filteredOrders.map((order) => (
              <tr key={order.id}>

                <td>{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.product}</td>
                <td>{order.date}</td>
                <td>₹{order.amount.toLocaleString("en-IN")}</td>

                <td>
                  <span className={`order-status ${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </td>

                <td>
                  <select
                    value={order.status}
                    onChange={(e) =>
                      updateStatus(order.id, e.target.value)
                    }
                    disabled={order.status === "Cancelled"}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>

              </tr>
            ))}

          </tbody>

        </table>

        {filteredOrders.length === 0 && (
          <p className="orders-empty">No orders found.</p>
        )}

      </div>

    </div>
  );
}

export default Orders;
