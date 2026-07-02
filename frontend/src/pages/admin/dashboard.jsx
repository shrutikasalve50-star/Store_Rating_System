import React, { useEffect, useState } from "react";
import { getStats } from "../../services/adminservice";

const Dashboard = () => {

  const [stats, setStats] = useState({
    users: 0,
    stores: 0,
    ratings: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await getStats();
      setStats(data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="dashboard">

      <h1>Admin Dashboard</h1>

      <div className="dashboard-grid">

        <div className="dashboard-card">
          <h2>{stats.users}</h2>
          <p>Total Users</p>
        </div>

        <div className="dashboard-card">
          <h2>{stats.stores}</h2>
          <p>Total Stores</p>
        </div>

        <div className="dashboard-card">
          <h2>{stats.ratings}</h2>
          <p>Total Ratings</p>
        </div>

      </div>

    </div>
  );
};

export default Dashboard;