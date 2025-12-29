import { useState } from "react"
import IconCheck from "../assets/icons/check.svg?react"
import IconPencil from "../assets/icons/pencil.svg?react"
import IconTrash from "../assets/icons/trash.svg?react"
import IconX from "../assets/icons/x.svg?react"
import ButtonIcon from "../components/button-icon"
import Card from "../components/card"
import InputCheckbox from "../components/input-checkbox"
import InputText from "../components/input-text"
import Text from "../components/text"

export default function TaskItem() {
	const [isEditing, setIsEditing] = useState(false)

	// function handleToggleEditing() {
	// 	setIsEditing(!isEditing)
	// }

	function handleEditTask() {
		setIsEditing(true)
	}

	function exitEditTask() {
		setIsEditing(false)
	}

	return (
		<Card size={"md"} className="flex items-center gap-4">
			{!isEditing ? (
				<>
					<InputCheckbox />
					<Text className="flex-1"> 🛍️ Fazer compras da semana</Text>
					<div className="flex gap-1 items-center justify-center">
						<ButtonIcon icon={IconTrash} variant={"tertiary"} />
						<ButtonIcon
							icon={IconPencil}
							variant={"tertiary"}
							onClick={handleEditTask}
						/>
					</div>
				</>
			) : (
				<>
					<InputText className="flex-1" />
					<div className="flex gap-1 items-center justify-center">
						<ButtonIcon
							icon={IconX}
							variant={"secondary"}
							onClick={exitEditTask}
						/>
						<ButtonIcon icon={IconCheck} variant={"primary"} />
					</div>
				</>
			)}
		</Card>
	)
}
