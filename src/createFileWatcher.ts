import type { ChokidarOptions, FSWatcher } from "chokidar";
import { watch } from "chokidar";

const isFSWatcher = (
	x: FSWatcher | ChokidarOptions | boolean | undefined,
): x is FSWatcher =>
	typeof x === "object" &&
	"add" in x &&
	typeof x.add === "function" &&
	"unwatch" in x &&
	typeof x.unwatch === "function";

export const createFileWatcher = (
	options: FSWatcher | ChokidarOptions | boolean | null,
): FSWatcher | null => {
	if (options === false || options === null) {
		return null;
	}
	if (isFSWatcher(options)) {
		return options;
	}
	return watch([], {
		// Served files already exist. A pending initial add can absorb their first edit.
		ignoreInitial: true,
		awaitWriteFinish: { stabilityThreshold: 300 },
		...(typeof options === "object" ? options : null),
	});
};
