export { selectorTasks } from './model/taskSelectors.ts'

export {
    addTask,
    toggleTask,
    deleteTask,
    setTag,
    taskReducer,
    editDeadline,
} from './model/taskSlice.ts'

export type { TaskListProps, TaskTag } from './model/taskTypes.ts'
export type { TaskDay } from './model/taskSlice.ts'
