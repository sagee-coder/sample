"use client";
import React from "react";
import { useState } from "react";
import { useEffect } from "react";

const App = () => {
  const [userData, setUserData] = useState([]);

  useEffect(() => {
    // fetch the data
    const getUsers = async () => {
      const response = await fetch("http://localhost:3000/users");
      const data = await response.json();
      setUserData(data);
    };

    // call the function
    getUsers();
  }, []);

  return (
    <div>
      <h1>Users</h1>
      {userData.map((user) => {
        return (
          <div key={user.id}>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
          </div>
        );
      })}
    </div>
  );
};

export default App;
