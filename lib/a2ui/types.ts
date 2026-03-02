// A2UI Protocol v0.9 TypeScript Type Definitions

// --- Dynamic value types (data binding) ---

export type DynamicString =
  | string
  | { path: string }
  | { call: string; args?: Record<string, unknown>; returnType?: string };

export type DynamicNumber =
  | number
  | { path: string }
  | { call: string; args?: Record<string, unknown>; returnType?: string };

export type DynamicBoolean =
  | boolean
  | { path: string }
  | { call: string; args?: Record<string, unknown>; returnType?: string };

// --- Child list (adjacency model) ---

export type ChildList =
  | string[] // explicit list of component IDs
  | { path: string; componentId: string }; // template for dynamic children

// --- Action types ---

export interface A2UIEventAction {
  name: string;
  context?: Record<string, unknown>;
}

export interface A2UIAction {
  event?: A2UIEventAction;
  functionCall?: { call: string; args?: Record<string, unknown> };
}

// --- Validation check ---

export interface ValidationCheck {
  call: string;
  args?: Record<string, unknown>;
  message: string;
}

// --- Choice option ---

export interface ChoiceOption {
  label: DynamicString;
  value: string;
}

// --- Tab item ---

export interface TabItem {
  title: DynamicString;
  child: string;
}

// --- Component definitions ---

export interface TextComponent {
  component: "Text";
  text: DynamicString;
  variant?: "h1" | "h2" | "h3" | "h4" | "h5" | "caption" | "body";
}

export interface ButtonComponent {
  component: "Button";
  child: string;
  variant?: "primary" | "secondary" | "text";
  action?: A2UIAction;
}

export interface CardComponent {
  component: "Card";
  child: string;
}

export interface TextFieldComponent {
  component: "TextField";
  label?: DynamicString;
  value?: DynamicString;
  variant?: "shortText" | "longText" | "number" | "date" | "obscured";
  checks?: ValidationCheck[];
}

export interface CheckBoxComponent {
  component: "CheckBox";
  label?: DynamicString;
  value?: DynamicBoolean;
}

export interface SliderComponent {
  component: "Slider";
  value?: DynamicNumber;
  min?: number;
  max?: number;
  step?: number;
  label?: DynamicString;
}

export interface ImageComponent {
  component: "Image";
  url: DynamicString;
  alt?: DynamicString;
}

export interface IconComponent {
  component: "Icon";
  name: DynamicString;
}

export interface DividerComponent {
  component: "Divider";
  axis?: "horizontal" | "vertical";
}

export interface TabsComponent {
  component: "Tabs";
  tabItems: TabItem[];
}

export interface ModalComponent {
  component: "Modal";
  entryPointChild: string;
  contentChild: string;
}

export interface ChoicePickerComponent {
  component: "ChoicePicker";
  variant?: "mutuallyExclusive" | "multiSelect";
  options: ChoiceOption[];
  value?: DynamicString;
}

export interface RowComponent {
  component: "Row";
  children: ChildList;
  align?: "start" | "center" | "end" | "stretch";
  justify?:
    | "start"
    | "center"
    | "end"
    | "spaceBetween"
    | "spaceAround"
    | "spaceEvenly";
}

export interface ColumnComponent {
  component: "Column";
  children: ChildList;
  align?: "start" | "center" | "end" | "stretch";
  justify?:
    | "start"
    | "center"
    | "end"
    | "spaceBetween"
    | "spaceAround"
    | "spaceEvenly";
  weight?: number;
}

export interface ListComponent {
  component: "List";
  children: ChildList;
}

export type A2UIComponentDef =
  | TextComponent
  | ButtonComponent
  | CardComponent
  | TextFieldComponent
  | CheckBoxComponent
  | SliderComponent
  | ImageComponent
  | IconComponent
  | DividerComponent
  | TabsComponent
  | ModalComponent
  | ChoicePickerComponent
  | RowComponent
  | ColumnComponent
  | ListComponent;

// --- Component node in the adjacency list ---

export interface A2UIComponentNode {
  id: string;
  component: string;
  weight?: number;
  [key: string]: unknown;
}

// --- Messages ---

export interface CreateSurfaceMessage {
  version?: string;
  createSurface: {
    surfaceId: string;
    catalogId?: string;
    theme?: Record<string, unknown>;
    sendDataModel?: boolean;
  };
}

export interface UpdateComponentsMessage {
  version?: string;
  updateComponents: {
    surfaceId: string;
    components: A2UIComponentNode[];
  };
}

export interface UpdateDataModelMessage {
  version?: string;
  updateDataModel: {
    surfaceId: string;
    path?: string;
    value?: unknown;
  };
}

export interface DeleteSurfaceMessage {
  version?: string;
  deleteSurface: {
    surfaceId: string;
  };
}

export interface StartRenderingMessage {
  version?: string;
  startRendering: {
    surfaceId: string;
  };
}

export type A2UIMessage =
  | CreateSurfaceMessage
  | UpdateComponentsMessage
  | UpdateDataModelMessage
  | DeleteSurfaceMessage
  | StartRenderingMessage;

// --- Type guards ---

export function isCreateSurface(msg: A2UIMessage): msg is CreateSurfaceMessage {
  return "createSurface" in msg;
}

export function isUpdateComponents(msg: A2UIMessage): msg is UpdateComponentsMessage {
  return "updateComponents" in msg;
}

export function isUpdateDataModel(msg: A2UIMessage): msg is UpdateDataModelMessage {
  return "updateDataModel" in msg;
}

export function isDeleteSurface(msg: A2UIMessage): msg is DeleteSurfaceMessage {
  return "deleteSurface" in msg;
}

export function isStartRendering(msg: A2UIMessage): msg is StartRenderingMessage {
  return "startRendering" in msg;
}
