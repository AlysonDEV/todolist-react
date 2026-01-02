import { cx } from "class-variance-authority"
import { useState } from "react"
import IconCheck from "../assets/icons/check.svg?react"
import IconPencil from "../assets/icons/pencil.svg?react"
import IconTrash from "../assets/icons/trash.svg?react"
import IconX from "../assets/icons/x.svg?react"
import ButtonIcon from "../components/button-icon"
import Card from "../components/card"
import InputCheckbox from "../components/input-checkbox"
import InputText from "../components/input-text"
import Skeleton from "../components/skeleton"
import Text from "../components/text"
import useTask from "../hooks/use-task"
import { type Task, TaskState } from "../models/task"

interface TaskItemProps {
	task: Task
	loading?: boolean
}

export default function TaskItem({ task, loading }: TaskItemProps) {
	const [isEditing, setIsEditing] = useState(task?.state === TaskState.Creating)

	const [taskTitle, setTaskTitle] = useState(task?.title ?? "")
	const {
		updateTask,
		updateTaskStatus,
		deleteTask,
		isUpdatingTask,
		isDeletingTask,
	} = useTask()

	function handleEditTask() {
		setIsEditing(true)
	}

	function exitEditTask() {
		if (task.state === TaskState.Creating && taskTitle.trim() === "") {
			deleteTask(task.id)
			return
		}

		setIsEditing(false)
	}

	function handleChangeTaskTitle(e: React.ChangeEvent<HTMLInputElement>) {
		setTaskTitle(e.target.value || "")
	}

	async function handleSaveTask(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault()
		await updateTask(task.id, { title: taskTitle })
		setIsEditing(false)
	}

	function handleChangeTaskStatus(e: React.ChangeEvent<HTMLInputElement>) {
		const checked = e.target.checked
		updateTaskStatus(task.id, checked)
	}

	async function handleDeleteTask() {
		deleteTask(task.id)
	}

	return (
		<Card size={"md"}>
			{!isEditing ? (
				<div className="flex items-center gap-4">
					<InputCheckbox
						checked={task?.concluded}
						onChange={handleChangeTaskStatus}
						loading={loading}
					/>
					{!loading ? (
						<Text
							className={cx("flex-1", {
								"line-through": task?.concluded,
							})}
						>
							{taskTitle}
						</Text>
					) : (
						<Skeleton className="flex-1 h-6" />
					)}
					<div className="flex gap-1 items-center justify-center">
						<ButtonIcon
							type="button"
							icon={IconTrash}
							variant={"tertiary"}
							onClick={handleDeleteTask}
							loading={loading}
							handling={isDeletingTask}
						/>
						<ButtonIcon
							type="button"
							icon={IconPencil}
							variant={"tertiary"}
							onClick={handleEditTask}
							loading={loading}
						/>
					</div>
				</div>
			) : (
				<form onSubmit={handleSaveTask} className="flex items-center gap-4">
					<InputText
						className="flex-1"
						value={taskTitle}
						onChange={handleChangeTaskTitle}
						required
						autoFocus
					/>
					<div className="flex gap-1 items-center justify-center">
						<ButtonIcon
							type="button"
							icon={IconX}
							variant={"secondary"}
							onClick={exitEditTask}
						/>
						<ButtonIcon
							type="submit"
							icon={IconCheck}
							variant={"primary"}
							loading={isUpdatingTask}
						/>
					</div>
				</form>
			)}
		</Card>
	)
}
