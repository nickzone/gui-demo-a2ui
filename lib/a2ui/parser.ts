import {
  A2UIMessage,
  isCreateSurface,
  isUpdateComponents,
  isUpdateDataModel,
  isDeleteSurface,
} from "./types";

/**
 * Parse a single JSON string into an A2UIMessage.
 * Returns null if parsing fails or the message is unrecognized.
 */
export function parseA2UIMessage(json: string): A2UIMessage | null {
  try {
    const obj = JSON.parse(json);
    if (
      isCreateSurface(obj) ||
      isUpdateComponents(obj) ||
      isUpdateDataModel(obj) ||
      isDeleteSurface(obj)
    ) {
      return obj as A2UIMessage;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Parse a JSONL string (multiple JSON objects separated by newlines)
 * into an array of A2UIMessages.
 */
export function parseA2UIMessages(jsonl: string): A2UIMessage[] {
  const lines = jsonl.split("\n").filter((line) => line.trim().length > 0);
  const messages: A2UIMessage[] = [];
  for (const line of lines) {
    const msg = parseA2UIMessage(line);
    if (msg) messages.push(msg);
  }
  return messages;
}

/**
 * Resolve a JSON Pointer path against a data model object.
 * Supports absolute paths (/foo/bar) and relative paths (foo/bar).
 */
export function resolveJsonPointer(
  dataModel: Record<string, unknown>,
  path: string
): unknown {
  if (!path || path === "/") return dataModel;

  const normalized = path.startsWith("/") ? path.slice(1) : path;
  const segments = normalized.split("/");

  let current: unknown = dataModel;
  for (const segment of segments) {
    if (current === null || current === undefined) return undefined;
    if (typeof current === "object" && !Array.isArray(current)) {
      current = (current as Record<string, unknown>)[segment];
    } else if (Array.isArray(current)) {
      const index = parseInt(segment, 10);
      if (isNaN(index)) return undefined;
      current = current[index];
    } else {
      return undefined;
    }
  }
  return current;
}

/**
 * Set a value at a JSON Pointer path in a data model object.
 * Creates intermediate objects as needed.
 */
export function setJsonPointer(
  dataModel: Record<string, unknown>,
  path: string,
  value: unknown
): Record<string, unknown> {
  if (!path || path === "/") {
    return typeof value === "object" && value !== null && !Array.isArray(value)
      ? { ...(value as Record<string, unknown>) }
      : dataModel;
  }

  const result = structuredClone(dataModel);
  const normalized = path.startsWith("/") ? path.slice(1) : path;
  const segments = normalized.split("/");

  let current: Record<string, unknown> = result;
  for (let i = 0; i < segments.length - 1; i++) {
    const seg = segments[i];
    if (!(seg in current) || typeof current[seg] !== "object") {
      current[seg] = {};
    }
    current = current[seg] as Record<string, unknown>;
  }

  const lastSeg = segments[segments.length - 1];
  if (value === undefined) {
    delete current[lastSeg];
  } else {
    current[lastSeg] = value;
  }

  return result;
}

/**
 * Resolve a DynamicString/DynamicNumber/DynamicBoolean value
 * against a data model.
 */
export function resolveDynamicValue<T = unknown>(
  dynamicValue: unknown,
  dataModel: Record<string, unknown>,
  scopePath?: string
): T | undefined {
  if (dynamicValue === null || dynamicValue === undefined) {
    return undefined;
  }

  if (typeof dynamicValue === "string" || typeof dynamicValue === "number" || typeof dynamicValue === "boolean") {
    return dynamicValue as T;
  }

  if (typeof dynamicValue === "object" && "path" in (dynamicValue as Record<string, unknown>)) {
    const pathVal = (dynamicValue as { path: string }).path;
    const isAbsolute = pathVal.startsWith("/");
    const resolvedPath = isAbsolute ? pathVal : (scopePath ? `${scopePath}/${pathVal}` : `/${pathVal}`);
    return resolveJsonPointer(dataModel, resolvedPath) as T;
  }

  // literalString / literalNumber / literalBoolean (v0.8 compat)
  if (typeof dynamicValue === "object") {
    const obj = dynamicValue as Record<string, unknown>;
    if ("literalString" in obj) return obj.literalString as T;
    if ("literalNumber" in obj) return obj.literalNumber as T;
    if ("literalBoolean" in obj) return obj.literalBoolean as T;
  }

  return undefined;
}
