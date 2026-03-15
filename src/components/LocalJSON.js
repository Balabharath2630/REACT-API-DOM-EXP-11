import React from "react";
import users from "../data/users.json";

function LocalJSON() {

  return (
    <div>

      <h2>Local JSON Data</h2>

      {users.map(user => (
        <div key={user.id}>
          <p>{user.name}</p>
          <p>{user.email}</p>
        </div>
      ))}

    </div>
  );
}

export default LocalJSON;