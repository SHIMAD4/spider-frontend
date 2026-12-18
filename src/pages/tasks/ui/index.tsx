import {
    ReactFlow,
    addEdge,
    Background,
    Controls,
    MiniMap,
} from '@xyflow/react'
import type { Connection } from '@xyflow/system'
import { useState, useCallback } from 'react'

import styles from './index.module.scss'
import '@xyflow/react/style.css'

const initialNodes = [
    { id: 'n1', position: { x: 0, y: 0 }, data: { label: 'Node 1' } },
    { id: 'n2', position: { x: 0, y: 100 }, data: { label: 'Node 2' } },
]
const initialEdges = [{ id: 'n1-n2', source: 'n1', target: 'n2' }]

export const TasksPage = () => {
    const [nodes, setNodes] = useState(initialNodes)
    const [edges, setEdges] = useState(initialEdges)

    const onNodesChange = useCallback(
        (changes: {
            applyTo: (
                arg0: {
                    id: string
                    position: { x: number; y: number }
                    data: { label: string }
                }[],
            ) => {
                id: string
                position: { x: number; y: number }
                data: { label: string }
            }[]
        }) => setNodes((nodesSnapshot) => changes.applyTo(nodesSnapshot)),
        [],
    )
    const onEdgesChange = useCallback(
        (changes: {
            applyTo: (
                arg0: { id: string; source: string; target: string }[],
            ) => { id: string; source: string; target: string }[]
        }) => setEdges((edgesSnapshot) => changes.applyTo(edgesSnapshot)),
        [],
    )
    const onConnect = useCallback(
        (params: Connection) =>
            setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
        [],
    )

    return (
        <div style={{ width: '100vw', height: '100vh' }}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                fitView
                proOptions={{ hideAttribution: true }}
            >
                <Background />
                <Controls className={styles.controls} />
                <MiniMap />
            </ReactFlow>
        </div>
    )
}
