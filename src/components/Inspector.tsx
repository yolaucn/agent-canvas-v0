import { useMemo } from "react";
import { useAgentCanvasStore } from "../store/agentCanvasStore";

const Inspector = () => {
  const nodes = useAgentCanvasStore((s) => s.nodes);
  const selectedNodeId = useAgentCanvasStore((s) => s.selectedNodeId);
  const updateNodeData = useAgentCanvasStore((s) => s.updateNodeData);
  const reset = useAgentCanvasStore((s) => s.reset);

  const selected = useMemo(
    () => nodes.find((n) => n.id === selectedNodeId) || null,
    [nodes, selectedNodeId]
  );

  return (
    <div style={{ borderTop: "1px solid #eee", paddingTop: 12 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <h4 style={{ margin: 0 }}>Inspector</h4>
        <button onClick={reset} style={styles.btn}>
          Reset
        </button>
      </div>

      {!selected ? (
        <div style={{ marginTop: 10, fontSize: 12, color: "#666" }}>
          双击画布节点开始编辑
        </div>
      ) : (
        <div style={{ marginTop: 10, display: "grid", gap: 10 }}>
          <div style={{ fontSize: 12, color: "#666" }}>
            <div>
              <b>ID</b>: {selected.id}
            </div>
            <div>
              <b>Kind</b>: {selected.data.kind}
            </div>
          </div>

          <label style={styles.label}>
            标题
            <input
              style={styles.input}
              value={selected.data.title}
              onChange={(e) =>
                updateNodeData(selected.id, { title: e.target.value })
              }
              placeholder="Node title"
            />
          </label>

          <label style={styles.label}>
            备注
            <textarea
              style={styles.textarea}
              value={selected.data.notes || ""}
              onChange={(e) =>
                updateNodeData(selected.id, { notes: e.target.value })
              }
              placeholder="notes..."
            />
          </label>

          <div style={{ fontSize: 12, color: "#666" }}>
            Week2 我们会在这里加 status/ output /error / timings , 并做
            “Run执行”
          </div>
        </div>
      )}
    </div>
  );
};

export default Inspector;

const styles: Record<string, React.CSSProperties> = {
  btn: {
    border: "1px solid #ddd",
    background: "#fff",
    borderRadius: 10,
    padding: "6px 10px",
    cursor: "pointer",
  },
  label: {
    display: "grid",
    gap: 6,
    fontSize: 12,
  },
  input: {
    border: "1px solid #ddd",
    borderRadius: 10,
    padding: "8px 10px",
    fontSize: 13,
    outline: "none",
  },
  textarea: {
    border: "1px solid #ddd",
    borderRadius: 10,
    padding: "8px 10px",
    fontSize: 13,
    outline: "none",
    minHeight: 80,
    resize: "vertical",
  },
};
