import React, { useState, useEffect } from "react";
import axios from "axios";

function AxiosAPI() {

  const [users, setUsers] = useState([]);

  useEffect(() => {

    axios.get("https://jsonplaceholder.typicode.com/users")
      .then(response => {
        setUsers(response.data);
      });

  }, []);

  return (
    <div>

      <h2>Axios API Example</h2>

      {users.map(user => (
        <div key={user.id}>
          <p>{user.name}</p>
          <p>{user.email}</p>
        </div>
      ))}

    </div>
  );
}

export default AxiosAPI;