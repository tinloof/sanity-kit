import {useCallback, useState} from "react";

export function useFolderLock(folder: string | undefined) {
	const [editing, setEditing] = useState(false);
	const startEditing = useCallback(() => setEditing(true), []);
	const stopEditing = useCallback(() => setEditing(false), []);
	return {folderLocked: !!folder && !editing, startEditing, stopEditing};
}
