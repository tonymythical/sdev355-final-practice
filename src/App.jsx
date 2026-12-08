import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import ToolsPage from "./components/ToolsPage.jsx";
import { ToolsContext } from "./context/ToolContexts.jsx";

function App() {
  const [tools, setTools] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    async function fetchTools() {
      const response = await fetch("/api/tools");
      const data = await response.json();
      if (!ignore) {
        setTools(data);
        setLoading(false);
      }
    }

    fetchTools();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <ToolsContext value={tools}>
      <div className="app">
        <Header count={tools.length} />
        {loading ? <p className="status">Loading tools...</p> : <ToolsPage />}
      </div>
    </ToolsContext>
  );
}

export default App;
