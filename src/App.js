import React from "react";
import FetchAPI from "./components/FetchAPI";
import AxiosAPI from "./components/AxiosAPI";
import LocalJSON from "./components/LocalJSON";

function App() {

  return (
    <div>

      <h1>React API Integration Demo</h1>

      <FetchAPI />

      <AxiosAPI />

      <LocalJSON />

    </div>
  );
}

export default App;