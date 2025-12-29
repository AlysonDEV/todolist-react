import IconPlus from "../assets/icons/plus.svg?react"
import Button from "../components/button"
import TaskItem from "./task-item"

export default function TasksList() {
	return (
		<>
			<section>
				<Button icon={IconPlus} className="w-full">
					Nova tarefa
				</Button>
			</section>

			<section className="space-y-2">
				<TaskItem />
				<TaskItem />
				<TaskItem />
			</section>
		</>
	)
}
