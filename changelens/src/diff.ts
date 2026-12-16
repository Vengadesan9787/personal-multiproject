import type { Change, ChangeLensOptions } from "./types.js";

function isPlainObject(
  value: unknown
): value is Record<string, unknown> {
  if (value === null || typeof value !== "object") return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

/**
 * Clone supported snapshot data. Arrays and plain objects are copied;
 * class instances, functions, symbols, bigints, and circular references fail fast.
 */
export function cloneSnapshot(
  value: unknown,
  ancestors = new WeakSet<object>()
): unknown {
  if (
    value === null ||
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean" ||
    typeof value === "undefined"
  ) {
    return value;
  }

  if (typeof value !== "object") {
    throw new TypeError("Snapshots must contain JSON-like data");
  }

  if (ancestors.has(value)) {
    throw new TypeError("Circular snapshots are not supported");
  }

  ancestors.add(value);
  try {
    if (Array.isArray(value)) {
      return value.map((item) => cloneSnapshot(item, ancestors));
    }

    if (isPlainObject(value)) {
      const result: Record<string, unknown> = Object.create(null);
      for (const key of Object.keys(value)) {
        result[key] = cloneSnapshot(value[key], ancestors);
      }
      return result;
    }

    throw new TypeError(
      "Snapshots support only plain objects, arrays, and primitives"
    );
  } finally {
    ancestors.delete(value);
  }
}

function isIgnored(path: string, ignored: Set<string>): boolean {
  for (const pattern of ignored) {
    if (path === pattern || path.startsWith(`${pattern}.`)) return true;
  }
  return false;
}

export function diffSnapshots(
  before: unknown,
  after: unknown,
  options: ChangeLensOptions = {}
): Change[] {
  const ignored = new Set(options.ignore ?? []);
  const changes: Change[] = [];

  function visit(oldValue: unknown, newValue: unknown, path: string): void {
    if (path && isIgnored(path, ignored)) return;
    if (Object.is(oldValue, newValue)) return;

    if (isPlainObject(oldValue) && isPlainObject(newValue)) {
      const keys = new Set([...Object.keys(oldValue), ...Object.keys(newValue)]);

      for (const key of keys) {
        const childPath = path ? `${path}.${key}` : key;
        const hasOld = Object.hasOwn(oldValue, key);
        const hasNew = Object.hasOwn(newValue, key);

        if (!hasOld) {
          if (!isIgnored(childPath, ignored)) {
            changes.push({
              path: childPath,
              type: "added",
              before: undefined,
              after: newValue[key]
            });
          }
          continue;
        }

        if (!hasNew) {
          if (!isIgnored(childPath, ignored)) {
            changes.push({
              path: childPath,
              type: "removed",
              before: oldValue[key],
              after: undefined
            });
          }
          continue;
        }

        visit(oldValue[key], newValue[key], childPath);
      }
      return;
    }

    changes.push({
      path,
      type: "updated",
      before: oldValue,
      after: newValue
    });
  }

  visit(before, after, "");
  return changes;
}
