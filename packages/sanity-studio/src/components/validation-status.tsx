import {ErrorOutlineIcon} from "@sanity/icons/ErrorOutline";
import {InfoOutlineIcon} from "@sanity/icons/InfoOutline";
import {WarningOutlineIcon} from "@sanity/icons/WarningOutline";
import {Box, Flex, Stack, Text} from "@sanity/ui";
import {Tooltip} from "@sanity/ui/tooltip";

type ValidationLevel = "error" | "warning" | "info";

const levels = {
	error: {Icon: ErrorOutlineIcon, tone: "critical"},
	warning: {Icon: WarningOutlineIcon, tone: "caution"},
	info: {Icon: InfoOutlineIcon, tone: "primary"},
} as const;

function LevelIcon({level}: {level: ValidationLevel}) {
	const {Icon, tone} = levels[level];
	return <Icon style={{color: `var(--card-badge-${tone}-icon-color)`}} />;
}

export function ValidationStatus({
	validation,
}: {
	validation: {level: ValidationLevel; message: string}[];
}) {
	const level = validation.some((item) => item.level === "error")
		? "error"
		: validation.some((item) => item.level === "warning")
			? "warning"
			: "info";

	return (
		<Tooltip
			portal
			placement="top"
			fallbackPlacements={["bottom", "right", "left"]}
			content={
				<Stack gap={3} style={{maxWidth: 200}}>
					{validation.map((item, index) => (
						<Flex key={`${item.level}-${index}`}>
							<Box marginRight={2}>
								<Text size={1} weight="medium">
									<LevelIcon level={item.level} />
								</Text>
							</Box>
							<Box flex={1}>
								<Text size={1}>{item.message}</Text>
							</Box>
						</Flex>
					))}
				</Stack>
			}
		>
			<Text size={1} weight="medium">
				<LevelIcon level={level} />
			</Text>
		</Tooltip>
	);
}
