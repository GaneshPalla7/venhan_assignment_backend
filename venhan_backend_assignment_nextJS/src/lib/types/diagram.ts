// Type definitions for the diagram flow application
import { Node, Edge } from 'reactflow';

export interface DiagramNode extends Node {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: { label: string };
}

export interface DiagramEdge extends Edge {
  id: string;
  source: string;
  target: string;
  type?: string;
}

export interface DiagramMetadata {
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

export interface NodeFormData {
  id: string;
  label: string;
  x: number;
  y: number;
  type: string;
}

export interface EdgeFormData {
  id: string;
  source: string;
  target: string;
  type: string;
}
