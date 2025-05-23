"use client"

// 2. Create the JourneyContext with proper state and actions
// contexts/JourneyContext.tsx
import React, { createContext, useContext, useCallback, useEffect, useState } from 'react';
import { 
  Node, Edge, Connection, ReactFlowInstance,
  NodeChange, EdgeChange, applyNodeChanges, applyEdgeChanges, addEdge
} from 'reactflow';
import { FlowState, FlowActions } from '@/hooks/journey/useFlowState';

// Create the context
type JourneyContextType = FlowState & FlowActions;
const JourneyContext = createContext<JourneyContextType | null>(null);

// Provider component
export function JourneyProvider({ children }: { children: React.ReactNode }) {
  // State
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);
  const [dropTargetEdge, setDropTargetEdge] = useState<Edge | null>(null);
  const [edgeMidpoints, setEdgeMidpoints] = useState<Record<string, { x: number; y: number }>>({});

  // Actions
  const onNodesChange = useCallback((changes: NodeChange[]) => {
    setNodes((nds) => applyNodeChanges(changes, nds));
  }, []);

  const onEdgesChange = useCallback((changes: EdgeChange[]) => {
    setEdges((eds) => applyEdgeChanges(changes, eds));
  }, []);

  const onConnect = useCallback((params: Connection) => {
    setEdges((eds) => addEdge({ ...params, type: 'customEdge' }, eds));
  }, []);

  // Update edge midpoints when nodes or edges change
  const updateEdgeMidpoints = useCallback(() => {
    if (!nodes.length) return;

    const midpoints: Record<string, { x: number; y: number }> = {};

    edges.forEach(edge => {
      const sourceNode = nodes.find(node => node.id === edge.source);
      const targetNode = nodes.find(node => node.id === edge.target);

      if (sourceNode && targetNode) {
        // Calculate center point of the edge
        const sourceX = sourceNode.position.x + 200; // Roughly center of node
        const sourceY = sourceNode.position.y + 60; // Bottom of node
        const targetX = targetNode.position.x + 60; // Roughly center of node
        const targetY = targetNode.position.y; // Top of node

        midpoints[edge.id] = {
          x: (sourceX + targetX) / 2,
          y: (sourceY + targetY) / 2
        };
      }
    });

    setEdgeMidpoints(midpoints);
  }, [nodes, edges]);

  // Helper to reset edge styling
  const resetEdgeStyles = useCallback(() => {
    setDropTargetEdge(null);
    setEdges(eds => eds.map(e => ({ ...e, style: undefined })));
  }, []);

  // Update midpoints when nodes or edges change
  useEffect(() => {
    updateEdgeMidpoints();
  }, [nodes, edges, updateEdgeMidpoints]);

  // Combine all state and actions
  const value = {
    nodes,
    edges,
    reactFlowInstance,
    dropTargetEdge,
    edgeMidpoints,
    setNodes,
    setEdges,
    onNodesChange,
    onEdgesChange,
    setReactFlowInstance,
    setDropTargetEdge,
    updateEdgeMidpoints,
    onConnect,
    resetEdgeStyles
  };

  return (
    <JourneyContext.Provider value={value}>
      {children}
    </JourneyContext.Provider>
  );
}

// Custom hook to use the context
export function useJourney() {
  const context = useContext(JourneyContext);
  if (!context) {
    throw new Error('useJourney must be used within JourneyProvider');
  }
  return context;
}