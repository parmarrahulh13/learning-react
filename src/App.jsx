import { useState, useEffect } from "react";
import Form from "./Form.jsx";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Effect ran");
  });

  return (
    <>
      {/* <Form/> */}
      <h1>{count}</h1>

      <button onClick={() => setCount(count + 1)}>+</button>
    </>
  );
}

export default App;
