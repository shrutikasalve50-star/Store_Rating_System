import React, { useEffect, useState } from "react";
import { getOwnerDashboard } from "../../services/ownerservice";
import { useAuth } from "../../context/authcontext";
import { useNavigate } from "react-router-dom";
import "./owner.css";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const res = await getOwnerDashboard();
      setData(res);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (loading) {
    return (
      <h2 style={{ textAlign: "center", marginTop: 50 }}>
        Loading dashboard...
      </h2>
    );
  }

  if (!data || !data.store) {
    return (
      <div className="page-container">
        <h2>No Store Assigned</h2>
      </div>
    );
  }

  return (
    <div className="page-container">

      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h1>Store Owner Dashboard</h1>

        <button className="btn-primary" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Store Card */}
      <div className="card">

        <h2>{data.store.name}</h2>

        <p>
          <strong>Email:</strong> {data.store.email}
        </p>

        <p>
          <strong>Address:</strong> {data.store.address}
        </p>

        <p>
          <strong>Average Rating:</strong>{" "}
          {Number(data.avg || 0).toFixed(1)}
        </p>

      </div>

      {/* Ratings Table */}
      <div style={{ marginTop: "30px" }}>

        <h2>Users Who Rated</h2>

        <table className="table">

          <thead>

            <tr>
              <th>User Name</th>
              <th>Email</th>
              <th>Rating</th>
            </tr>

          </thead>

          <tbody>

            {data.ratings && data.ratings.length > 0 ? (
              data.ratings.map((r) => (
                <tr key={r.id}>
                  <td>{r.user?.name}</td>
                  <td>{r.user?.email}</td>
                  <td>{r.rating}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" style={{ textAlign: "center" }}>
                  No ratings yet
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Dashboard;