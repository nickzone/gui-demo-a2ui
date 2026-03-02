"use client";

import {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";
import {
  A2UIStoreState,
  StoreAction,
  createInitialState,
  a2uiReducer,
} from "@/lib/a2ui/store";
import {
  A2UIMessage,
  isCreateSurface,
  isUpdateComponents,
  isUpdateDataModel,
  isDeleteSurface,
  isStartRendering,
} from "@/lib/a2ui/types";

interface A2UIContextValue {
  state: A2UIStoreState;
  dispatch: (action: StoreAction) => void;
  processMessage: (msg: A2UIMessage) => void;
  processMessages: (msgs: A2UIMessage[]) => void;
}

const A2UIContext = createContext<A2UIContextValue | null>(null);

export function useA2UI() {
  const ctx = useContext(A2UIContext);
  if (!ctx) throw new Error("useA2UI must be used within A2UIProvider");
  return ctx;
}

interface A2UIProviderProps {
  children: ReactNode;
  messages?: A2UIMessage[];
}

export function A2UIProvider({ children, messages }: A2UIProviderProps) {
  const [state, dispatch] = useReducer(a2uiReducer, undefined, createInitialState);

  const processMessage = useCallback(
    (msg: A2UIMessage) => {
      if (isCreateSurface(msg)) {
        dispatch({
          type: "CREATE_SURFACE",
          surfaceId: msg.createSurface.surfaceId,
          catalogId: msg.createSurface.catalogId,
          theme: msg.createSurface.theme,
          sendDataModel: msg.createSurface.sendDataModel,
        });
      } else if (isUpdateComponents(msg)) {
        dispatch({
          type: "UPDATE_COMPONENTS",
          surfaceId: msg.updateComponents.surfaceId,
          components: msg.updateComponents.components,
        });
      } else if (isUpdateDataModel(msg)) {
        dispatch({
          type: "UPDATE_DATA_MODEL",
          surfaceId: msg.updateDataModel.surfaceId,
          path: msg.updateDataModel.path,
          value: msg.updateDataModel.value,
        });
      } else if (isDeleteSurface(msg)) {
        dispatch({
          type: "DELETE_SURFACE",
          surfaceId: msg.deleteSurface.surfaceId,
        });
      } else if (isStartRendering(msg)) {
        dispatch({
          type: "START_RENDERING",
          surfaceId: msg.startRendering.surfaceId,
        });
      }
    },
    [dispatch]
  );

  const processMessages = useCallback(
    (msgs: A2UIMessage[]) => {
      for (const msg of msgs) {
        processMessage(msg);
      }
    },
    [processMessage]
  );

  useEffect(() => {
    if (messages && messages.length > 0) {
      dispatch({ type: "RESET" });
      processMessages(messages);
    }
  }, [messages, processMessages]);

  return (
    <A2UIContext.Provider value={{ state, dispatch, processMessage, processMessages }}>
      {children}
    </A2UIContext.Provider>
  );
}
