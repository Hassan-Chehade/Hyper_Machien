import React, { useEffect, useState } from "react";
import axios from "axios";
import { formatPrice } from "../price";
import { Card } from "./ui";

const URL = "http://localhost:5000/api/admin/orders";

const AdminOrders = ({ onError }) => {
  const [orders, setOrders] = useState([]);

  const load = () => axios.get(URL).then((res) => setOrders(res.data)).catch(onError);

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setStatus = (id, status) => axios.put(`${URL}/${id}`, { status }).then(load).catch(onError);

  return (
    <div className="mb-10">
      <h2 className="title-sub mb-4">Orders</h2>
      {orders.length === 0 ? (
        <Card className="p-6 text-muted">No orders yet.</Card>
      ) : (
        <div className="table-wrap">
          <table className="data-table data-table-stack">
            <thead>
              <tr>
                {["Order", "Customer", "Items", "Total", "Status"].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>
                    <span className="font-medium">#{o.id}</span>
                    <div className="text-muted">{new Date(o.created_at).toLocaleString()}</div>
                  </td>
                  <td data-label="Customer" className="sm:min-w-[180px] text-right sm:text-left">
                    <div>
                    <span className="font-medium">{o.name}</span>
                    <div>{o.phone}</div>
                    <div>{o.address}, {o.city}</div>
                    {o.notes && <div className="text-muted">{o.notes}</div>}
                    </div>
                  </td>
                  <td data-label="Items">
                    <div>
                    {o.items.map((i) => (
                      <div key={i.id}>{i.name} x {i.quantity}</div>
                    ))}
                    </div>
                  </td>
                  <td data-label="Total" className="font-semibold">{formatPrice(o.total)}</td>
                  <td data-label="Status">
                    <select
                      value={o.status}
                      aria-label={`Status of order ${o.id}`}
                      onChange={(e) => setStatus(o.id, e.target.value)}
                      className="input input-sm !w-auto min-w-[130px]"
                    >
                      <option value="new">New</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
