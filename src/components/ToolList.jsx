import { useContext } from "react";
import { ToolsContext } from "../context/ToolContexts.jsx";
import ToolCard from "./ToolCard.jsx";

function ToolList() {
  const tools = useContext(ToolsContext);

  return (
    <div className="tool-list">
      {tools.map((tool) => (
        <ToolCard key={tool.id} tool={tool} />
      ))}
    </div>
  );
}

export default ToolList;