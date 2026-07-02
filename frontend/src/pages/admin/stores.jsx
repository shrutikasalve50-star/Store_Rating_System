import React, { useEffect, useState } from "react";
import { getStores } from "../../services/adminservice";

const Stores = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStores();
  }, []);

  const loadStores = async () => {
    try {
      setLoading(true);
      const data = await getStores();

      // Backend returns array
      setStores(Array.isArray(data) ? data : data.stores || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <h2>Loading Stores...</h2>;

  return (
    <div className="page-container">

      <h2>Stores</h2>

      <table className="table">

        <thead>

          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Address</th>
            <th>Owner ID</th>
          </tr>

        </thead>

        <tbody>

          {stores.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>
                No stores found.
              </td>
            </tr>
          ) : (
            stores.map((store) => (
              <tr key={store.id}>
                <td>{store.name}</td>
                <td>{store.email}</td>
                <td>{store.address}</td>
                <td>{store.ownerId}</td>
              </tr>
            ))
          )}

        </tbody>

      </table>

    </div>
  );
};

export default Stores;