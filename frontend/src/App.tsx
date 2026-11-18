
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("Connecting...");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/health")
        .then((response) => {
          if (!response.ok) {
            throw new Error("Backend request failed");
          }
          return response.json();
        })
        .then((data) => {
          setMessage(data.message);
        })
        .catch((error) => {
          console.error(error);
          setMessage("Could not connect to the backend");
        })
        .finally(() => {
          setLoading(false);
        });
  }, []);

  return (
      <main>
        <h1>OVNI</h1>
        <p>Full-stack application</p>

        <h2>Backend connection</h2>
        <p>{loading ? "Connecting..." : message}</p>
      </main>
  );
}

export default App;
