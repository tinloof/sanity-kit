import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {after, test} from "node:test";

const {JSDOM} = createRequire(
	new URL("../../document-i18n/package.json", import.meta.url),
)("jsdom");
const dom = new JSDOM("<!doctype html><html><body></body></html>");
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
after(() => dom.window.close());

const {createElement: h, act} = await import("react");
const {createRoot} = await import("react-dom/client");
const {useFolderLock} = await import("../src/hooks/use-folder-lock.ts");

async function mount(folder) {
	let lock;
	function Probe(props) {
		lock = useFolderLock(props.folder);
		return null;
	}
	const root = createRoot(document.createElement("div"));
	const render = (next) => act(async () => root.render(h(Probe, {folder: next})));
	await render(folder);
	return {
		get lock() {
			return lock;
		},
		render,
		unmount: () => act(async () => root.unmount()),
	};
}

test("a folder that arrives after mount locks", async () => {
	const field = await mount(undefined);
	assert.equal(field.lock.folderLocked, false);
	await field.render("blog");
	assert.equal(field.lock.folderLocked, true);
	await field.unmount();
});

test("typing a folder into the full path does not lock until blur", async () => {
	const field = await mount(undefined);
	await act(async () => field.lock.startEditing());
	await field.render("blog");
	assert.equal(field.lock.folderLocked, false);
	await act(async () => field.lock.stopEditing());
	assert.equal(field.lock.folderLocked, true);
	await field.unmount();
});

test("unlocking keeps the folder editable, and an empty folder never locks", async () => {
	const field = await mount("blog");
	assert.equal(field.lock.folderLocked, true);
	await act(async () => field.lock.startEditing());
	assert.equal(field.lock.folderLocked, false);
	await act(async () => field.lock.stopEditing());
	await field.render("");
	assert.equal(field.lock.folderLocked, false);
	await field.unmount();
});
