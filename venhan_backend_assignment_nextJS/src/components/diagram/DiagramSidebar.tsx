"use client"

import { NodeForm } from './NodeForm';
import { EdgeForm } from './EdgeForm';
import { NodeFormData, EdgeFormData } from '@/lib/types/diagram';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Trash2, Download, Upload } from 'lucide-react';

interface DiagramSidebarProps {
  onAddNode: (node: NodeFormData) => void;
  onAddEdge: (edge: EdgeFormData) => void;
  onClearAll: () => void;
  onExport: () => void;
  onImport: (data: string) => void;
  nodeIds: string[];
  nodeCount: number;
  edgeCount: number;
}

export function DiagramSidebar({
  onAddNode,
  onAddEdge,
  onClearAll,
  onExport,
  onImport,
  nodeIds,
  nodeCount,
  edgeCount
}: DiagramSidebarProps) {
  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      onImport(content);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="w-80 bg-background border-r overflow-y-auto p-4 space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Diagram Statistics</CardTitle>
          <CardDescription>Current diagram overview</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Nodes:</span>
            <span className="font-semibold">{nodeCount}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Edges:</span>
            <span className="font-semibold">{edgeCount}</span>
          </div>
        </CardContent>
      </Card>

      <NodeForm onAddNode={onAddNode} />
      <EdgeForm onAddEdge={onAddEdge} nodeIds={nodeIds} />

      <Card>
        <CardHeader>
          <CardTitle>Actions</CardTitle>
          <CardDescription>Manage your diagram</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button onClick={onExport} variant="outline" className="w-full">
            <Download className="mr-2 h-4 w-4" />
            Export JSON
          </Button>

          <Button variant="outline" className="w-full relative">
            <Upload className="mr-2 h-4 w-4" />
            Import JSON
            <input
              type="file"
              accept=".json"
              onChange={handleFileImport}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </Button>

          <Button onClick={onClearAll} variant="destructive" className="w-full">
            <Trash2 className="mr-2 h-4 w-4" />
            Clear All
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
