import { useState } from "react";
import SystemBox from "./components/SystemBox";
import Text from "./components/Text";
import Button from "./components/Button";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <SystemBox>
      <Text fontSize="large" fontWeight="bold">Vite + React</Text>
      <SystemBox alignItems="center" justifyContent="center">
        <Button
          label={`${count}`}
          onClick={() => setCount((count) => count + 1)}
        />
      </SystemBox>
    </SystemBox>
  );
}

export default App;
