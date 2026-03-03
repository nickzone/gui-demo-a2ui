"use client";

import { useCallback, useEffect, useState } from "react";
import { SurfaceState } from "@/lib/a2ui/store";
import { useA2UI } from "./provider";
import { ComponentRenderer } from "./renderer";
import { Loader2 } from "lucide-react";

interface SurfaceRendererProps {
  surface: SurfaceState;
  onAction?: (action: { name: string; context?: Record<string, unknown> }) => void;
}

function RenderingSkeleton({ surfaceId }: { surfaceId: string }) {
  return (
    <div className="a2ui-surface animate-in fade-in duration-300 space-y-3 p-4">
      <div className="flex items-center gap-2 mb-4">
        <Loader2 size={16} className="animate-spin text-blue-500" />
        <span className="text-sm text-zinc-500 dark:text-zinc-400">
          正在生成 <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">{surfaceId}</span> ...
        </span>
      </div>
      <div className="space-y-3 animate-pulse">
        <div className="h-6 w-1/3 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="h-4 w-2/3 rounded bg-zinc-100 dark:bg-zinc-800" />
        <div className="h-10 w-full rounded bg-zinc-100 dark:bg-zinc-800" />
        <div className="h-10 w-full rounded bg-zinc-100 dark:bg-zinc-800" />
        <div className="h-9 w-1/4 rounded bg-zinc-200 dark:bg-zinc-700" />
      </div>
    </div>
  );
}

export function SurfaceRenderer({ surface, onAction }: SurfaceRendererProps) {
  const { dispatch } = useA2UI();
  const [exiting, setExiting] = useState(false);

  const handleLocalChange = useCallback(
    (path: string, value: unknown) => {
      dispatch({
        type: "SET_LOCAL_VALUE",
        surfaceId: surface.surfaceId,
        path,
        value,
      });
    },
    [dispatch, surface.surfaceId]
  );

  const handleAction = useCallback(
    (action: { name: string; context?: Record<string, unknown> }) => {
      onAction?.({
        name: action.name,
        context: {
          ...action.context,
          surfaceId: surface.surfaceId,
          formData: surface.dataModel,
        },
      });
    },
    [onAction, surface.surfaceId, surface.dataModel]
  );

  useEffect(() => {
    if (surface.renderingStatus === "deleting") {
      setExiting(true);
      const timer = setTimeout(() => {
        dispatch({ type: "REMOVE_SURFACE", surfaceId: surface.surfaceId });
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [surface.renderingStatus, surface.surfaceId, dispatch]);

  if (surface.renderingStatus === "rendering") {
    return <RenderingSkeleton surfaceId={surface.surfaceId} />;
  }

  const rootNode = surface.componentMap.get("root");
  if (!rootNode) {
    return <RenderingSkeleton surfaceId={surface.surfaceId} />;
  }

  return (
    <div
      className={`a2ui-surface transition-all duration-300 ${
        exiting
          ? "opacity-0 scale-95 translate-y-2"
          : "animate-in fade-in slide-in-from-bottom-2 duration-300"
      }`}
    >
      <ComponentRenderer
        componentId="root"
        surface={surface}
        onLocalChange={handleLocalChange}
        onAction={handleAction}
      />
    </div>
  );
}

export function AllSurfaces({
  onAction,
}: {
  onAction?: (action: { name: string; context?: Record<string, unknown> }) => void;
}) {
  const { state } = useA2UI();
  const surfaces = Array.from(state.surfaces.values());

  if (surfaces.length === 0) return null;

  return (
    <div className="flex flex-col gap-4">
      {surfaces.map((surface) => (
        <SurfaceRenderer
          key={surface.surfaceId}
          surface={surface}
          onAction={onAction}
        />
      ))}
    </div>
  );
}
