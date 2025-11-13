"use client"

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus } from 'lucide-react';
import { NodeFormData } from '@/lib/types/diagram';

interface NodeFormProps {
  onAddNode: (node: NodeFormData) => void;
}

export function NodeForm({ onAddNode }: NodeFormProps) {
  const [formData, setFormData] = useState<NodeFormData>({
    id: '',
    label: '',
    x: 0,
    y: 0,
    type: 'default'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.id || !formData.label) {
      alert('Please fill in all required fields');
      return;
    }
    onAddNode(formData);
    setFormData({
      id: '',
      label: '',
      x: 0,
      y: 0,
      type: 'default'
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add New Node</CardTitle>
        <CardDescription>Create a new node in the diagram</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="node-id">Node ID *</Label>
            <Input
              id="node-id"
              placeholder="e.g., node-1"
              value={formData.id}
              onChange={(e) => setFormData({ ...formData, id: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="node-label">Label *</Label>
            <Input
              id="node-label"
              placeholder="e.g., Start"
              value={formData.label}
              onChange={(e) => setFormData({ ...formData, label: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="node-x">Position X</Label>
              <Input
                id="node-x"
                type="number"
                value={formData.x}
                onChange={(e) => setFormData({ ...formData, x: Number(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="node-y">Position Y</Label>
              <Input
                id="node-y"
                type="number"
                value={formData.y}
                onChange={(e) => setFormData({ ...formData, y: Number(e.target.value) })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="node-type">Node Type</Label>
            <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
              <SelectTrigger id="node-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">Default</SelectItem>
                <SelectItem value="input">Input</SelectItem>
                <SelectItem value="output">Output</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button type="submit" className="w-full">
            <Plus className="mr-2 h-4 w-4" />
            Add Node
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
