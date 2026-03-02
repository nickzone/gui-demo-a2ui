"use client";

const alignMap: Record<string, string> = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
};

const justifyMap: Record<string, string> = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  spaceBetween: "justify-between",
  spaceAround: "justify-around",
  spaceEvenly: "justify-evenly",
};

interface A2UIColumnProps {
  align?: string;
  justify?: string;
  weight?: number;
  children: React.ReactNode;
}

export function A2UIColumn({ align, justify, weight, children }: A2UIColumnProps) {
  const alignClass = alignMap[align ?? "stretch"] ?? "items-stretch";
  const justifyClass = justifyMap[justify ?? "start"] ?? "justify-start";
  const style = weight ? { flex: weight } : undefined;

  return (
    <div className={`flex flex-col gap-3 ${alignClass} ${justifyClass}`} style={style}>
      {children}
    </div>
  );
}
