import Canvas from "./components/Canvas";
import Inspector from "./components/Inspector";
import NodePalette from "./components/NodePalette";


function App() {
  return (
    <div style={{ display: "flex", height: "100vh", width: "100vw" }}>
      <aside style={styles.aside}>
        <h3 style={styles.h3}>Agent Canvas v0</h3>
        <p>Week 1: 拖拽节点 + 连线 + 编辑节点数据</p>
        <NodePalette />
        <div style={{height:12}}></div>
        <Inspector />
      </aside>
      <main style={{flex:1}}>
        <Canvas />
      </main>
    </div>
  );
}

export default App;

const styles: Record<string, React.CSSProperties> = {
  aside: {
    width: 320,
    borderRight: "1px solid #eee",
    padding: 16,
    boxSizing: "border-box",
    overflow: "auto",
    background: "#fafafa",
  },
  h3: {
    margin: "0, 0, 8px 0",
  },
  p: {
    margin: "0 0 12px 0",
    color: "#666",
    fontSize: 12,
    lineHeight: 1.4,
  },
};
