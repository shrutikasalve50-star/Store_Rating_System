import React, { useEffect, useState } from "react";
import { getUsers } from "../../services/adminservice";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [sort, setSort] = useState("name");
  const [order, setOrder] = useState("ASC");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, [sort, order]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const data = await getUsers(sort, order);

      // Backend returns array
      setUsers(Array.isArray(data) ? data : data.users || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <h2>Loading Users...</h2>;

  return (
    <div className="page-container">

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 20,
        }}
      >
        <h2>Users</h2>

        <div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="name">Name</option>
            <option value="email">Email</option>
            <option value="address">Address</option>
            <option value="role">Role</option>
          </select>

          <select
            value={order}
            onChange={(e) => setOrder(e.target.value)}
            style={{ marginLeft: 10 }}
          >
            <option value="ASC">Ascending</option>
            <option value="DESC">Descending</option>
          </select>

        </div>
      </div>

      <table className="table">

        <thead>

          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Address</th>
          </tr>

        </thead>

        <tbody>

          {users.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>
                No users found.
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{user.address}</td>
              </tr>
            ))
          )}

        </tbody>

      </table>

    </div>
  );
};

export default Users;