import React from 'react'
import { getTask } from '../lib/task'
import TaskCard from '../components/TaskCard'
import { AddTask } from '../components/AddTask'
import { createATask } from '../lib/Action'

export default async function page() {
    const tasks = await getTask()
    return (
        <div>
            <h2>Task {tasks.length}</h2>
            <AddTask createATask={createATask} ></AddTask>
            <div className='grid grid-cols-3 gap-5'>
                {
                    tasks.map(item => <TaskCard key={item.id} item={item}></TaskCard>)
                }
            </div>
        </div>
    )
}
