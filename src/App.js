import React, { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);

  // API call
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <div>
      <h1>User List</h1>

      {users.map((user) => (
        <div key={user.id}>
          <p><b>Username:</b> {user.username}</p>
          <p><b>Email:</b> {user.email}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;


    // question 1

// import React from "react";
// import Child from "./Child"; 

// function App() {
//   const name = "Ansh";
//   const age = 19;

//   return (
//     <div>
//       <h1>Parent Component</h1>

//       {/* Props pass kar rahe hain */}

//       <Child name={name} age={age} />
//     </div>
//   );
// }

// export default App;
