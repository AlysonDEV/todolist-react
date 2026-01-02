import { useEffect, useState } from "react"
import useLocalStorage from "use-local-storage"
import { delay } from "../helpers/utils"
import { TASKS_KEY, type Task, TaskState } from "../models/task"

export default function useTasks() {
	const [tasksData] = useLocalStorage<Task[]>(TASKS_KEY, [])
	const [tasks, setTasks] = useState<Task[]>([])
	const [isLoadingTasks, setIsLoadingTasks] = useState(true)

	async function fetchTasks() {
		if (isLoadingTasks) {
			await delay(2000)
			setIsLoadingTasks(false)
		}

		setTasks(tasksData)
	}

	useEffect(() => {
		fetchTasks()
	}, [tasksData])

	return {
		tasks,
		tasksCreated: tasks?.filter((task) => task.state !== TaskState.Creating)
			.length,
		tasksConcludedCount: tasks?.filter((task) => task.concluded).length,
		isLoadingTasks,
	}
}
