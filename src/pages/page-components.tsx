import CheckIcon from "../assets/icons/check.svg?react"
import PencilIcon from "../assets/icons/pencil.svg?react"
import PlusIcon from "../assets/icons/plus.svg?react"
import SpinnerIcon from "../assets/icons/spinner.svg?react"
import TrashIcon from "../assets/icons/trash.svg?react"
import XIcon from "../assets/icons/x.svg?react"
import Badge from "../components/badge"
import Button from "../components/button"
import ButtonIcon from "../components/button-icon"
import Card from "../components/card"
import Container from "../components/container"
import Icon from "../components/icon"
import InputCheckbox from "../components/input-checkbox"
import InputText from "../components/input-text"
import Skeleton from "../components/skeleton"
import Text from "../components/text"

export default function PageComponents() {
	return (
		<Container>
			teste
			<div className="grid gap-10">
				<div className="flex flex-col gap-2">
					<Text variant={"body-sm-bold"} className="text-pink-base">
						Olá mundo
					</Text>
					<Text variant={"body-md"} className="text-pink-base">
						Olá mundo
					</Text>
					<Text variant={"body-md-bold"}>Olá mundo</Text>
					<Text>Levar o dog para passear</Text>
				</div>

				<div className="flex gap-1">
					<Icon svg={TrashIcon} className="fill-green-base" />
					<Icon svg={CheckIcon} className="fill-green-base" />
					<Icon svg={PencilIcon} className="fill-green-base" />
					<Icon svg={PlusIcon} className="fill-green-base" />
					<Icon svg={SpinnerIcon} className="fill-green-base" animate={true} />
					<Icon svg={XIcon} className="fill-green-base" />
				</div>

				<div className="flex gap-1">
					<Badge variant="secondary">5</Badge>
					<Badge variant="primary">2 de 5</Badge>

					<Badge loading>5</Badge>
				</div>

				<div>
					<Button variant="primary" icon={PlusIcon}>
						Nova tarefa
					</Button>
					<Button variant="primary" icon={PlusIcon} handling>
						Criando
					</Button>
				</div>

				<div className="flex gap-1">
					<ButtonIcon icon={TrashIcon} />
					<ButtonIcon icon={TrashIcon} variant="secondary" />
					<ButtonIcon icon={TrashIcon} variant="tertiary" />

					<ButtonIcon icon={TrashIcon} loading />
					<ButtonIcon icon={TrashIcon} handling />
				</div>

				<div className="flex flex-col gap-1">
					<InputText />
					<InputText className="disabled" />
				</div>

				<div className="">
					<InputCheckbox />
					<InputCheckbox loading />
				</div>

				<div>
					<Card size="md">Olá mundo</Card>
				</div>

				<div className="space-y-2">
					<Skeleton className="h-6" />
					<Skeleton className="h-6" />
					<Skeleton className="w-96 h-6" />
				</div>
			</div>
		</Container>
	)
}
