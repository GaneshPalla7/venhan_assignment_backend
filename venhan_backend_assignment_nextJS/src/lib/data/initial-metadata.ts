// Initial metadata for the diagram flow
import { DiagramMetadata } from '../types/diagram';

export const initialMetadata: DiagramMetadata = {
  nodes: [
    {
      id: '1',
      type: 'default',
      position: { x: 100, y: 100 },
      data: { label: 'Start Node' }
    },
    {
      id: '2',
      type: 'default',
      position: { x: 300, y: 100 },
      data: { label: 'Process Node' }
    },
    {
      id: '3',
      type: 'default',
      position: { x: 500, y: 100 },
      data: { label: 'End Node' }
    }
  ],
  edges: [
    {
      id: 'e1-2',
      source: '1',
      target: '2',
      type: 'smoothstep'
    },
    {
      id: 'e2-3',
      source: '2',
      target: '3',
      type: 'smoothstep'
    }
  ]
};
