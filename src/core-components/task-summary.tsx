import Badge from "../components/badge"
import Text from "../components/text"

export default function TaskSummary() {
	return (
		<>
			<div className="flex items-center gap-2">
				<Text variant={"body-sm-bold"} className="text-gray-300!">
					Tarefas criadas
				</Text>
				<Badge variant={"secondary"}>0</Badge>
			</div>
			<div className="flex items-center gap-2">
				<Text variant={"body-sm-bold"} className="text-gray-300!">
					Concluídas
				</Text>
				<Badge variant={"primary"}>0 de 0</Badge>
			</div>
		</>
	)
}
