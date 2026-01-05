import React, { useCallback, useMemo, useRef } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  addEdge,
  type Connection,
  type Edge,
  type Node,
  type ReactFlowInstance,
  useEdgesState,
  useNodesState,
} from "reactflow";
import "reactflow/dist/style.css";

import AgentNode from "./nodes/AgentNode";
import {
  useAgentCanvasStore,
  type AgentNodeData,
  type NodeKind,
} from "../store/agentCanvasStore";

const nodeTypes = { agentNode: AgentNode };

const Canvas = () => {
  const reactFlowWrapperRef = useRef<HTMLDivElement | null>(null);
  const rfInstanceRef = useRef<ReactFlowInstance | null>(null);

  const storeNodes = useAgentCanvasStore((s) => s.nodes);
  const storeEdges = useAgentCanvasStore((s) => s.edges);
  const setStoreNodes = useAgentCanvasStore((s) => s.setNodes);
  const setStoreEdges = useAgentCanvasStore((s) => s.setEdges);
  const addNodeToStore = useAgentCanvasStore((s) => s.addNode);
  const setSelectedNodeId = useAgentCanvasStore((s) => s.setSelectedNodeId);

  // ReactFlow 内部state （仍与 store 同步）
  const [nodes, setNodes, onNodesChange] = useNodesState<AgentNodeData>(
    storeNodes as Node<AgentNodeData>[]
  );
  const [edges, setEdges, onEdgesChange] = useEdgesState(storeEdges as Edge[]);

  // store->flow 同步（ 当 store改变时更新flow）
  React.useEffect(() => setNodes(storeNodes), [storeNodes, setNodes]);
  React.useEffect(() => setEdges(storeEdges), [storeEdges, setEdges]);

  // flow-> store 同步（当flow 改变时回写 store)
  React.useEffect(() => setStoreNodes(nodes), [nodes, setStoreNodes]);
  React.useEffect(() => setStoreEdges(edges), [edges, setStoreEdges]);

  const onConnect = useCallback(
    (connection: Connection) => {
      setEdges((eds) => addEdge({ ...connection, animated: true }, eds));
    },
    [setEdges]
  );

  const onInit = useCallback((instance: ReactFlowInstance) => {
    rfInstanceRef.current = instance;
  }, []);

  const onDragOver = useCallback((evt: React.DragEvent) => {
    evt.preventDefault();
    evt.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (evt: React.DragEvent) => {
      evt.preventDefault();
      const kind = evt.dataTransfer.getData(
        "application/agent-node-kind"
      ) as NodeKind;
      if (!kind) return;

      const bounds = reactFlowWrapperRef.current?.getBoundingClientRect();
      const rf = rfInstanceRef.current;
      if (!bounds || !rf) return;

      const position = rf.project({
        x: evt.clientX - bounds.left,
        y: evt.clientY - bounds.top,
      });
      addNodeToStore(kind, position);
    },
    [addNodeToStore]
  );

  const onNodeDoubleClick = useCallback(
    (_: any, node: Node<AgentNodeData>) => {
      setSelectedNodeId(node.id);
    },
    [setSelectedNodeId]
  );

  const onPaneClick = useCallback(() => {
    setSelectedNodeId(null);
  }, [setSelectedNodeId]);

  const fitViewOptions = useMemo(() => ({ padding: 0.2 }), []);

  return (
    <div ref={reactFlowWrapperRef} style={{ width: "100%", height: "100%" }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onInit={onInit}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onNodeDoubleClick={onNodeDoubleClick}
        onPaneClick={onPaneClick}
        fitView
        fitViewOptions={fitViewOptions}
      >
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
};

export default Canvas;
