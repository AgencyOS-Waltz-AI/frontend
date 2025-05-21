import { useState, useCallback } from 'react';
import { 
  // Node, 
  Edge, 
  Connection, 
  useNodesState, 
  useEdgesState, 
  addEdge,
  ReactFlowInstance
} from 'reactflow';

// Custom hook to manage the flow state (nodes, edges, etc.)
export function useFlowState() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);
  const [dropTargetEdge, setDropTargetEdge] = useState<Edge | null>(null);
  const [edgeMidpoints, setEdgeMidpoints] = useState<Record<string, {x: number, y: number}>>({});

  // Handle connections between nodes
  const onConnect = useCallback(
    (params: Connection) => {
      // setEdges(eds => addEdge({ ...params, type: 'customEdge' }, eds));
    },
    [setEdges]
  );

  // Update edge midpoints when nodes or edges change
  const updateEdgeMidpoints = useCallback(() => {
    if (!nodes.length) return;
    
    const midpoints: Record<string, {x: number, y: number}> = {};
    
    edges.forEach(edge => {
      const sourceNode = nodes.find(node => node.id === edge.source);
      const targetNode = nodes.find(node => node.id === edge.target);
      
      if (sourceNode && targetNode) {
        // Calculate center point of the edge
        const sourceX = sourceNode.position.x + 200; // Roughly center of node
        const sourceY = sourceNode.position.y + 60;  // Bottom of node
        const targetX = targetNode.position.x + 60;  // Roughly center of node
        const targetY = targetNode.position.y;       // Top of node
        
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
  }, [setEdges]);

  return {
    nodes,
    edges,
    setNodes,
    setEdges,
    onNodesChange,
    onEdgesChange,
    reactFlowInstance,
    setReactFlowInstance,
    dropTargetEdge,
    setDropTargetEdge,
    edgeMidpoints,
    updateEdgeMidpoints,
    onConnect,
    resetEdgeStyles
  };
}