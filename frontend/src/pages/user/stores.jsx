import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/authcontext";
import { getStores, submitRating } from "../../services/userservice";

const Stores = () => {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  useEffect(() => {
    loadStores();
  }, []);

  const loadStores = async () => {
    try {
      const data = await getStores();
      setStores(data);
    } catch (err) {
      console.log(err);
    }
  };
  const handleLogout = () => {
  logout();
  navigate("/login");
};

  const handleRating = async (storeId, rating) => {
  if (!rating) return;

  try {
    await submitRating(storeId, Number(rating));
    await loadStores();
  } catch (err) {
    console.log("RATING ERROR:", err);
  }
};

  const filteredStores = stores.filter((store) => {
    const q = search.toLowerCase();

    return (
      store.name.toLowerCase().includes(q) ||
      store.address.toLowerCase().includes(q)
    );
  });

  return (
    <div className="page-container">

  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "20px",
    }}
  >
    <div>
      <h2>🏪 Stores</h2>

      <p>
        Welcome, <b>{user?.name}</b>
      </p>

      <p>{user?.email}</p>
    </div>

    <div>

      <button
        className="btn-primary"
        onClick={() => navigate("/change-password")}
        style={{ marginRight: "10px" }}
      >
        🔒 Change Password
      </button>

      <button
        className="btn-primary"
        onClick={handleLogout}
        style={{
          background: "#dc3545",
          color: "#fff",
        }}
      >
        🚪 Logout
      </button>

    </div>

  </div>      <table className="table">

        <thead>

          <tr>
            <th>Name</th>
            <th>Address</th>
            <th>Overall Rating</th>
            <th>Your Rating</th>
            <th>Submit Rating</th>
          </tr>

        </thead>

        <tbody>

          {filteredStores.map((store) => (

            <tr key={store.id}>

              <td>{store.name}</td>

              <td>{store.address}</td>

              <td>
  {store.avgRating ? Number(store.avgRating).toFixed(1) : "0.0"}
</td>
              <td>{store.userRating ?? "-"}</td>

              <td>

                <select
                  defaultValue={store.userRating || ""}
                  onChange={(e) =>
                    handleRating(
                      store.id,
                      e.target.value
                    )
                  }
                >
                  <option value="">Rate</option>

                  {[1, 2, 3, 4, 5].map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}

                </select>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
};

export default Stores;