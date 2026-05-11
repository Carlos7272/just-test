import React from "react";

export default function SectionHeading({ index, title, subtitle, testId }) {
  return (
    <div className="mb-12" data-testid={testId}>
      <div className="flex items-center gap-4 mb-3">
        <span className="font-mono text-sm text-[#39ff14]">{index}.</span>
        <h2 className="font-mono text-2xl sm:text-3xl font-bold text-[#e6f1e6]">
          {title}
        </h2>
        <span className="hidden sm:block flex-1 h-px bg-gradient-to-r from-[#2a3a2a] to-transparent" />
      </div>
      {subtitle && (
        <p className="text-[#9ab09a] max-w-2xl text-base leading-relaxed pl-8">
          {subtitle}
        </p>
      )}
    </div>
  );
}
