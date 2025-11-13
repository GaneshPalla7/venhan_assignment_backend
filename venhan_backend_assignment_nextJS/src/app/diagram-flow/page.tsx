"use client"

import { useState, useCallback, useEffect } from 'react';
import ReactFlow, {
  Node,
  Edge,
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { DiagramSidebar } from '@/components/diagram/DiagramSidebar';
import { initialMetadata } from '@/lib/data/initial-metadata';
import { NodeFormData, EdgeFormData } from '@/lib/types/diagram';
import { toast } from 'sonner';

const STORAGE_KEY = 'diagram-flow-data';

export default function DiagramFlowPage() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialMetadata.nodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialMetadata.edges);
  const [isClient, setIsClient] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    setIsClient(true);
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setNodes(data.nodes || initialMetadata.nodes);
        setEdges(data.edges || initialMetadata.edges);
        toast.success('Diagram loaded from previous session');
      } catch (error) {
        console.error('Failed to load saved diagram:', error);
        toast.error('Failed to load saved diagram');
      }
    }
  }, [setNodes, setEdges]);

  // Save to localStorage whenever nodes or edges change
  useEffect(() => {
    if (isClient) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ nodes, edges }));
    }
  }, [nodes, edges, isClient]);

  const onConnect = useCallback(
    (params: Connection) => {
      const newEdge = {
        ...params,
        id: `e${params.source}-${params.target}`,
        type: 'smoothstep',
      };
      setEdges((eds) => addEdge(newEdge, eds));
      toast.success('Edge connected');
    },
    [setEdges]
  );

  const handleAddNode = useCallback(
    (nodeData: NodeFormData) => {
      const existingNode = nodes.find((n) => n.id === nodeData.id);
      if (existingNode) {
        toast.error('Node with this ID already exists');
        return;
      }

      const newNode: Node = {
        id: nodeData.id,
        type: nodeData.type,
        position: { x: nodeData.x, y: nodeData.y },
        data: { label: nodeData.label },
      };

      setNodes((nds) => [...nds, newNode]);
      toast.success(`Node "${nodeData.label}" added`);
    },
    [nodes, setNodes]
  );

  const handleAddEdge = useCallback(
    (edgeData: EdgeFormData) => {
      const existingEdge = edges.find((e) => e.id === edgeData.id);
      if (existingEdge) {
        toast.error('Edge with this ID already exists');
        return;
      }

      const sourceExists = nodes.find((n) => n.id === edgeData.source);
      const targetExists = nodes.find((n) => n.id === edgeData.target);

      if (!sourceExists || !targetExists) {
        toast.error('Source or target node does not exist');
        return;
      }

      const newEdge: Edge = {
        id: edgeData.id,
        source: edgeData.source,
        target: edgeData.target,
        type: edgeData.type,
      };

      setEdges((eds) => [...eds, newEdge]);
      toast.success('Edge added');
    },
    [edges, nodes, setEdges]
  );

  const handleClearAll = useCallback(() => {
    if (confirm('Are you sure you want to clear all nodes and edges?')) {
      setNodes([]);
      setEdges([]);
      toast.success('Diagram cleared');
    }
  }, [setNodes, setEdges]);

  const handleExport = useCallback(() => {
    const data = { nodes, edges };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `diagram-flow-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Diagram exported');
  }, [nodes, edges]);

  const handleImport = useCallback(
    (content: string) => {
      try {
        const data = JSON.parse(content);
        if (!data.nodes || !data.edges) {
          throw new Error('Invalid format');
        }
        setNodes(data.nodes);
        setEdges(data.edges);
        toast.success('Diagram imported successfully');
      } catch (error) {
        console.error('Import error:', error);
        toast.error('Failed to import diagram. Please check the file format.');
      }
    },
    [setNodes, setEdges]
  );

  const nodeIds = nodes.map((n) => n.id);

  return (
    <div className="h-screen flex">
      <DiagramSidebar
        onAddNode={handleAddNode}
        onAddEdge={handleAddEdge}
        onClearAll={handleClearAll}
        onExport={handleExport}
        onImport={handleImport}
        nodeIds={nodeIds}
        nodeCount={nodes.length}
        edgeCount={edges.length}
      />

      <div className="flex-1 relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
          attributionPosition="bottom-left"
        >
          <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
          <Controls />
          <MiniMap
            nodeStrokeWidth={3}
            zoomable
            pannable
            className="bg-background border"
          />
        </ReactFlow>
      </div>
    </div>
  );
}
