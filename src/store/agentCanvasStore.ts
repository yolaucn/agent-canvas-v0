import { create } from "zustand";
import type { Edge, Node } from "reactflow";
import { nanoid } from "nanoid";

export type NodeKind = "input" | "llm" | "tool" | "output";

export type AgentNodeData = {
  kind: NodeKind;
  title: string;
  notes?: string;
  // Week2 会加 status ,output, error, timings...
};

type CanvasState = {
  nodes: Node<AgentNodeData>[];
  edges: Edge[];

  selectedNodeId: string | null;

  addNode: (kind: NodeKind, position: { x: number; y: number }) => void;
  updateNodeData: (id: string, patch: Partial<AgentNodeData>) => void;

  setNodes: (nodes: Node<AgentNodeData>[]) => void;
  setEdges: (edges: Edge[]) => void;

  setSelectedNodeId: (id: string | null) => void;
  reset: () => void;
};

const defaultTitle = (kind: NodeKind) => {
  switch (kind) {
    case "input":
      return "Input";
    case "llm":
      return "LLM";
    case "tool":
      return "Tool";
    case "output":
      return "Output";
  }
};

export const useAgentCanvasStore = create<CanvasState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,

  addNode: (kind, position) => {
    const id = nanoid(10);
    const node: Node<AgentNodeData> = {
      id,
      type: "agentNode",
      position,
      data: {
        kind,
        title: defaultTitle(kind),
        notes: "",
      },
    };
    set({ nodes: [...get().nodes, node] });
  },

  updateNodeData: (id, patch) => {
    set({
      nodes: get().nodes.map((n) =>
        n.id === id ? { ...n, data: { ...n.data, ...patch } } : n
      ),
    });
  },

  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),

  setSelectedNodeId: (id) => set({ selectedNodeId: id }),
  reset: () => set({ nodes: [], edges: [], selectedNodeId: null }),
}));
