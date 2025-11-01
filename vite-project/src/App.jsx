import { useState, useEffect } from "react";
import UserList from "./components/UserList";

export default function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div>
      <h1>👥 User Directory</h1>
      <UserList users={users} />
    </div>
  );
}