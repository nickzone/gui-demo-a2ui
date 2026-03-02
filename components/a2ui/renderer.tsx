"use client";

import { useCallback } from "react";
import { A2UIComponentNode } from "@/lib/a2ui/types";
import { SurfaceState } from "@/lib/a2ui/store";
import { A2UIText } from "./atoms/text";
import { A2UIButton } from "./atoms/button";
import { A2UICard } from "./atoms/card";
import { A2UITextField } from "./atoms/text-field";
import { A2UICheckBox } from "./atoms/checkbox";
import { A2UISlider } from "./atoms/slider";
import { A2UIImage } from "./atoms/image-component";
import { A2UIIcon } from "./atoms/icon";
import { A2UIDivider } from "./atoms/divider";
import { A2UITabs } from "./atoms/tabs";
import { A2UIModal } from "./atoms/modal";
import { A2UIChoicePicker } from "./atoms/choice-picker";
import { A2UIRow } from "./layout/row";
import { A2UIColumn } from "./layout/column";
import { A2UIList } from "./layout/list-component";

interface ComponentRendererProps {
  componentId: string;
  surface: SurfaceState;
  scopePath?: string;
  onLocalChange: (path: string, value: unknown) => void;
  onAction: (action: { name: string; context?: Record<string, unknown> }) => void;
  depth?: number;
}

const MAX_DEPTH = 30;

export function ComponentRenderer({
  componentId,
  surface,
  scopePath,
  onLocalChange,
  onAction,
  depth = 0,
}: ComponentRendererProps) {
  const node = surface.componentMap.get(componentId);
  if (!node || depth > MAX_DEPTH) return null;

  const renderChild = useCallback(
    (childId: string, childScopePath?: string) => (
      <ComponentRenderer
        key={childId}
        componentId={childId}
        surface={surface}
        scopePath={childScopePath ?? scopePath}
        onLocalChange={onLocalChange}
        onAction={onAction}
        depth={depth + 1}
      />
    ),
    [surface, scopePath, onLocalChange, onAction, depth]
  );

  const renderChildren = (childList: unknown): React.ReactNode => {
    if (!childList) return null;

    // Explicit array of IDs
    if (Array.isArray(childList)) {
      return childList.map((id: string) => renderChild(id));
    }

    // Template (dynamic children from data binding)
    if (typeof childList === "object" && childList !== null) {
      const tmpl = childList as { path?: string; componentId?: string };
      if (tmpl.path && tmpl.componentId) {
        const arr = resolveFromDataModel(surface.dataModel, tmpl.path);
        if (Array.isArray(arr)) {
          return arr.map((_, index) =>
            renderChild(tmpl.componentId!, `${tmpl.path}/${index}`)
          );
        }
      }
    }
    return null;
  };

  const { dataModel } = surface;
  const comp = node.component;

  switch (comp) {
    case "Text":
      return (
        <A2UIText
          text={node.text}
          variant={node.variant as string}
          dataModel={dataModel}
          scopePath={scopePath}
        />
      );

    case "Button":
      return (
        <A2UIButton
          variant={node.variant as string}
          action={node.action as { event?: { name: string; context?: Record<string, unknown> }; functionCall?: { call: string; args?: Record<string, unknown> } }}
          onAction={onAction}
        >
          {node.child ? renderChild(node.child as string) : "Button"}
        </A2UIButton>
      );

    case "Card":
      return (
        <A2UICard>
          {node.child ? renderChild(node.child as string) : null}
        </A2UICard>
      );

    case "TextField":
      return (
        <A2UITextField
          label={node.label}
          value={node.value}
          variant={node.variant as string}
          dataModel={dataModel}
          scopePath={scopePath}
          surfaceId={surface.surfaceId}
          onLocalChange={onLocalChange}
        />
      );

    case "CheckBox":
      return (
        <A2UICheckBox
          label={node.label}
          value={node.value}
          dataModel={dataModel}
          scopePath={scopePath}
          onLocalChange={onLocalChange}
        />
      );

    case "Slider":
      return (
        <A2UISlider
          label={node.label}
          value={node.value}
          min={node.min as number}
          max={node.max as number}
          step={node.step as number}
          dataModel={dataModel}
          scopePath={scopePath}
          onLocalChange={onLocalChange}
        />
      );

    case "Image":
      return (
        <A2UIImage
          url={node.url}
          alt={node.alt}
          dataModel={dataModel}
          scopePath={scopePath}
        />
      );

    case "Icon":
      return (
        <A2UIIcon
          name={node.name}
          dataModel={dataModel}
          scopePath={scopePath}
        />
      );

    case "Divider":
      return <A2UIDivider axis={node.axis as string} />;

    case "Tabs":
      return (
        <A2UITabs
          tabItems={(node.tabItems as { title: unknown; child: string }[]) ?? []}
          dataModel={dataModel}
          scopePath={scopePath}
          renderChild={(childId) => renderChild(childId)}
        />
      );

    case "Modal":
      return (
        <A2UIModal
          entryPointChild={
            node.entryPointChild
              ? renderChild(node.entryPointChild as string)
              : null
          }
          contentChild={
            node.contentChild
              ? renderChild(node.contentChild as string)
              : null
          }
        />
      );

    case "ChoicePicker":
      return (
        <A2UIChoicePicker
          variant={node.variant as string}
          options={(node.options as { label: unknown; value: string }[]) ?? []}
          value={node.value}
          dataModel={dataModel}
          scopePath={scopePath}
          onLocalChange={onLocalChange}
        />
      );

    case "Row":
      return (
        <A2UIRow
          align={node.align as string}
          justify={node.justify as string}
        >
          {renderChildren(node.children)}
        </A2UIRow>
      );

    case "Column":
      return (
        <A2UIColumn
          align={node.align as string}
          justify={node.justify as string}
          weight={node.weight}
        >
          {renderChildren(node.children)}
        </A2UIColumn>
      );

    case "List":
      return <A2UIList>{renderChildren(node.children)}</A2UIList>;

    default:
      return (
        <div className="p-2 rounded bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 text-xs text-amber-700 dark:text-amber-300">
          Unknown component: {comp}
        </div>
      );
  }
}

function resolveFromDataModel(
  dataModel: Record<string, unknown>,
  path: string
): unknown {
  if (!path || path === "/") return dataModel;
  const normalized = path.startsWith("/") ? path.slice(1) : path;
  const segments = normalized.split("/");
  let current: unknown = dataModel;
  for (const seg of segments) {
    if (current === null || current === undefined) return undefined;
    if (Array.isArray(current)) {
      current = current[parseInt(seg, 10)];
    } else if (typeof current === "object") {
      current = (current as Record<string, unknown>)[seg];
    } else {
      return undefined;
    }
  }
  return current;
}
