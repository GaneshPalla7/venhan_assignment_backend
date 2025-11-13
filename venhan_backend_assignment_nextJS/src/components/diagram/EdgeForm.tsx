"use client"

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { EdgeFormData } from '@/lib/types/diagram';

interface EdgeFormProps {
  onAddEdge: (edge: EdgeFormData) => void;
  nodeIds: string[];
}

export function EdgeForm({ onAddEdge, nodeIds }: EdgeFormProps) {
  const [formData, setFormData] = useState<EdgeFormData>({
    id: '',
    source: '',
    target: '',
    type: 'smoothstep'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.id || !formData.source || !formData.target) {
      alert('Please fill in all required fields');
      return;
    }
    if (formData.source === formData.target) {
      alert('Source and target cannot be the same node');
      return;
    }
    onAddEdge(formData);
    setFormData({
      id: '',
      source: '',
      target: '',
      type: 'smoothstep'
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add New Edge</CardTitle>
        <CardDescription>Connect two nodes with an edge</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="edge-id">Edge ID *</Label>
            <Input
              id="edge-id"
              placeholder="e.g., edge-1-2"
              value={formData.id}
              onChange={(e) => setFormData({ ...formData, id: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edge-source">Source Node *</Label>
            <Select value={formData.source} onValueChange={(value) => setFormData({ ...formData, source: value })}>
              <SelectTrigger id="edge-source">
                <SelectValue placeholder="Select source node" />
              </SelectTrigger>
              <SelectContent>
                {nodeIds.length === 0 ? (
                  <SelectItem value="none" disabled>No nodes available</SelectItem>
                ) : (
                  nodeIds.map((id) => (
                    <SelectItem key={id} value={id}>{id}</SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="edge-target">Target Node *</Label>
            <Select value={formData.target} onValueChange={(value) => setFormData({ ...formData, target: value })}>
              <SelectTrigger id="edge-target">
                <SelectValue placeholder="Select target node" />
              </SelectTrigger>
              <SelectContent>
                {nodeIds.length === 0 ? (
                  <SelectItem value="none" disabled>No nodes available</SelectItem>
                ) : (
                  nodeIds.map((id) => (
                    <SelectItem key={id} value={id}>{id}</SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="edge-type">Edge Type</Label>
            <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
              <SelectTrigger id="edge-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="smoothstep">Smooth Step</SelectItem>
                <SelectItem value="straight">Straight</SelectItem>
                <SelectItem value="step">Step</SelectItem>
                <SelectItem value="default">Default</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button type="submit" className="w-full" disabled={nodeIds.length < 2}>
            <ArrowRight className="mr-2 h-4 w-4" />
            Add Edge
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
