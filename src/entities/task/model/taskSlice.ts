import { type PayloadAction, createSlice } from '@reduxjs/toolkit'

import { generateDays } from '../lib/generateDays.ts'
import type { PayloadActionType, TaskTypes } from './taskTypes.ts'

export type TaskDay = {
    id: number
    tasks: TaskTypes[]
    date: string
}

const initialDays = localStorage.getItem('days')

const initialState: TaskDay[] = initialDays
    ? JSON.parse(initialDays)
    : generateDays()

const taskSlice = createSlice({
    name: 'tasks',
    initialState,
    reducers: {
        addTask: (state, action: PayloadAction<PayloadActionType>) => {
            const day = state.find((day) => day.id === action.payload.dayId)

            if (!day) return

            day.tasks.push({
                id: action.payload.id,
                text: action.payload.text,
                completed: action.payload.completed,
                deadline: action.payload.deadline,
            })
        },
        toggleTask: (
            state,
            action: PayloadAction<{
                id: PayloadActionType['id']
                dayId: PayloadActionType['dayId']
            }>,
        ) => {
            const day = state.find((day) => day.id === action.payload.dayId)

            if (!day) return

            const task = day.tasks.find((task) => task.id === action.payload.id)

            if (task) {
                task.completed = !task.completed
            }
        },
        deleteTask: (
            state,
            action: PayloadAction<{
                id: PayloadActionType['id']
                dayId: PayloadActionType['dayId']
            }>,
        ) => {
            const day = state.find((day) => day.id === action.payload.dayId)

            if (!day) return

            day.tasks = day.tasks.filter(
                (task) => task.id !== action.payload.id,
            )
        },
        setTag: (
            state,
            action: PayloadAction<{
                dayId: PayloadActionType['dayId']
                taskId: PayloadActionType['id']
                tag: PayloadActionType['tag'] | null
            }>,
        ) => {
            const day = state.find((day) => day.id === action.payload.dayId)

            if (!day) return

            const task = day.tasks.find(
                (task) => task.id === action.payload.taskId,
            )

            if (!task) return

            task.tag = action.payload.tag
        },
        editDeadline: (
            state,
            action: PayloadAction<{
                taskId: PayloadActionType['id']
                dayId: PayloadActionType['dayId']
                deadline: PayloadActionType['deadline']
            }>,
        ) => {
            const day = state.find((day) => day.id === action.payload.dayId)

            if (!day) return

            const task = day.tasks.find(
                (task) => task.id === action.payload.taskId,
            )

            if (!task) return

            task.deadline = action.payload.deadline
        },
    },
})

export const { addTask, toggleTask, deleteTask, setTag, editDeadline } =
    taskSlice.actions
export const taskReducer = taskSlice.reducer
