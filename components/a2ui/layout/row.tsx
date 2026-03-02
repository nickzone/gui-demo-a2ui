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

interface A2UIRowProps {
  align?: string;
  justify?: string;
  children: React.ReactNode;
}

export function A2UIRow({ align, justify, children }: A2UIRowProps) {
  const alignClass = alignMap[align ?? "stretch"] ?? "items-stretch";
  const justifyClass = justifyMap[justify ?? "start"] ?? "justify-start";

  return (
    <div className={`flex flex-row gap-3 ${alignClass} ${justifyClass} flex-wrap`}>
      {children}
    </div>
  );
}
