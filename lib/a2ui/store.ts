import { A2UIComponentNode } from "./types";
import { setJsonPointer } from "./parser";

// --- Surface state ---

export type RenderingStatus = "idle" | "rendering" | "complete" | "deleting";

export interface SurfaceState {
  surfaceId: string;
  catalogId?: string;
  theme?: Record<string, unknown>;
  sendDataModel?: boolean;
  componentMap: Map<string, A2UIComponentNode>;
  dataModel: Record<string, unknown>;
  renderingStatus: RenderingStatus;
}

// --- Store actions ---

export type StoreAction =
  | { type: "CREATE_SURFACE"; surfaceId: string; catalogId?: string; theme?: Record<string, unknown>; sendDataModel?: boolean }
  | { type: "UPDATE_COMPONENTS"; surfaceId: string; components: A2UIComponentNode[] }
  | { type: "UPDATE_DATA_MODEL"; surfaceId: string; path?: string; value?: unknown }
  | { type: "DELETE_SURFACE"; surfaceId: string }
  | { type: "START_RENDERING"; surfaceId: string }
  | { type: "REMOVE_SURFACE"; surfaceId: string }
  | { type: "SET_LOCAL_VALUE"; surfaceId: string; path: string; value: unknown }
  | { type: "RESET" };

// --- Store state ---

export interface A2UIStoreState {
  surfaces: Map<string, SurfaceState>;
}

export function createInitialState(): A2UIStoreState {
  return { surfaces: new Map() };
}

// --- Reducer ---

export function a2uiReducer(
  state: A2UIStoreState,
  action: StoreAction
): A2UIStoreState {
  switch (action.type) {
    case "START_RENDERING": {
      const newSurfaces = new Map(state.surfaces);
      const existing = newSurfaces.get(action.surfaceId);
      if (existing) {
        newSurfaces.set(action.surfaceId, { ...existing, renderingStatus: "rendering" });
      } else {
        newSurfaces.set(action.surfaceId, {
          surfaceId: action.surfaceId,
          componentMap: new Map(),
          dataModel: {},
          renderingStatus: "rendering",
        });
      }
      return { surfaces: newSurfaces };
    }

    case "CREATE_SURFACE": {
      const newSurfaces = new Map(state.surfaces);
      const existing = newSurfaces.get(action.surfaceId);
      newSurfaces.set(action.surfaceId, {
        surfaceId: action.surfaceId,
        catalogId: action.catalogId,
        theme: action.theme,
        sendDataModel: action.sendDataModel,
        componentMap: existing?.componentMap ?? new Map(),
        dataModel: existing?.dataModel ?? {},
        renderingStatus: existing?.renderingStatus ?? "rendering",
      });
      return { surfaces: newSurfaces };
    }

    case "UPDATE_COMPONENTS": {
      const newSurfaces = new Map(state.surfaces);
      const surface = newSurfaces.get(action.surfaceId);
      if (!surface) {
        const componentMap = new Map<string, A2UIComponentNode>();
        for (const comp of action.components) {
          componentMap.set(comp.id, comp);
        }
        newSurfaces.set(action.surfaceId, {
          surfaceId: action.surfaceId,
          componentMap,
          dataModel: {},
          renderingStatus: "complete",
        });
      } else {
        const newComponentMap = new Map(surface.componentMap);
        for (const comp of action.components) {
          newComponentMap.set(comp.id, comp);
        }
        newSurfaces.set(action.surfaceId, {
          ...surface,
          componentMap: newComponentMap,
          renderingStatus: "complete",
        });
      }
      return { surfaces: newSurfaces };
    }

    case "UPDATE_DATA_MODEL": {
      const newSurfaces = new Map(state.surfaces);
      const surface = newSurfaces.get(action.surfaceId);
      if (!surface) return state;

      const newDataModel = setJsonPointer(
        surface.dataModel,
        action.path ?? "/",
        action.value
      );
      newSurfaces.set(action.surfaceId, {
        ...surface,
        dataModel: newDataModel,
      });
      return { surfaces: newSurfaces };
    }

    case "SET_LOCAL_VALUE": {
      const newSurfaces = new Map(state.surfaces);
      const surface = newSurfaces.get(action.surfaceId);
      if (!surface) return state;

      const newDataModel = setJsonPointer(
        surface.dataModel,
        action.path,
        action.value
      );
      newSurfaces.set(action.surfaceId, {
        ...surface,
        dataModel: newDataModel,
      });
      return { surfaces: newSurfaces };
    }

    case "DELETE_SURFACE": {
      const newSurfaces = new Map(state.surfaces);
      const surface = newSurfaces.get(action.surfaceId);
      if (surface) {
        newSurfaces.set(action.surfaceId, { ...surface, renderingStatus: "deleting" });
      }
      return { surfaces: newSurfaces };
    }

    case "REMOVE_SURFACE": {
      const newSurfaces = new Map(state.surfaces);
      newSurfaces.delete(action.surfaceId);
      return { surfaces: newSurfaces };
    }

    case "RESET":
      return createInitialState();

    default:
      return state;
  }
}
