"use client";

import React from "react";
import { SkillStat, SkillType } from "@/types";
import { getSkillAccuracy } from "@/lib/scoring";

interface RadarChartProps {
  skillStats: Record<SkillType, SkillStat>;
  size?: number;
  compact?: boolean;
}

const AXES: { key: SkillType; label: string; labelTh: string; angleDeg: number }[] = [
  { key: "vocab", label: "Vocab", labelTh: "คำศัพท์", angleDeg: -90 }, // Top
  { key: "grammar", label: "Grammar", labelTh: "ไวยากรณ์", angleDeg: 0 }, // Right
  { key: "reading", label: "Reading", labelTh: "การอ่าน", angleDeg: 90 }, // Bottom
  { key: "listening", label: "Listening", labelTh: "การฟัง", angleDeg: 180 }, // Left
];

/** กราฟเรดาร์ 4 ทักษะ (Pure SVG ไม่ต้องลง Chart Library) */
export default function RadarChart({ skillStats, size = 260, compact = false }: RadarChartProps) {
  const center = size / 2;
  const maxRadius = size * (compact ? 0.31 : 0.33);
  const rings = [25, 50, 75, 100];

  const getPoint = (angleDeg: number, percent: number) => {
    const rad = (angleDeg * Math.PI) / 180;
    const r = (Math.max(8, percent) / 100) * maxRadius; // ขั้นต่ำ 8% เพื่อให้เห็นรูปร่าง
    return {
      x: center + r * Math.cos(rad),
      y: center + r * Math.sin(rad),
    };
  };

  const getRawPoint = (angleDeg: number, radiusRatio: number) => {
    const rad = (angleDeg * Math.PI) / 180;
    const r = radiusRatio * maxRadius;
    return {
      x: center + r * Math.cos(rad),
      y: center + r * Math.sin(rad),
    };
  };

  const accuracies: Record<SkillType, number> = {
    vocab: getSkillAccuracy(skillStats.vocab),
    grammar: getSkillAccuracy(skillStats.grammar),
    reading: getSkillAccuracy(skillStats.reading),
    listening: getSkillAccuracy(skillStats.listening),
  };

  const dataPoints = AXES.map((axis) => getPoint(axis.angleDeg, accuracies[axis.key]));
  const polygonPoints = dataPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

  return (
    <div className="flex flex-col items-center">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="overflow-visible select-none"
        role="img"
        aria-label="4-Skill TOEIC Radar Chart"
      >
        {/* วงแหวนตาราง (Grid Rings) */}
        {rings.map((ring) => {
          const pts = AXES.map((axis) => {
            const p = getRawPoint(axis.angleDeg, ring / 100);
            return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
          }).join(" ");
          return (
            <polygon
              key={ring}
              points={pts}
              fill={ring === 100 ? "#FFF7F2" : "none"}
              stroke="#E2E8F0"
              strokeWidth={ring === 100 ? 1.5 : 1}
              strokeDasharray={ring === 100 ? undefined : "3 3"}
            />
          );
        })}

        {/* เส้นแกน 4 ทิศ */}
        {AXES.map((axis) => {
          const end = getRawPoint(axis.angleDeg, 1);
          return (
            <line
              key={axis.key}
              x1={center}
              y1={center}
              x2={end.x}
              y2={end.y}
              stroke="#CBD5E1"
              strokeWidth={1.2}
            />
          );
        })}

        {/* พื้นที่คะแนนสีส้ม KMITL */}
        <polygon
          points={polygonPoints}
          fill="#F26522"
          fillOpacity={0.28}
          stroke="#F26522"
          strokeWidth={2.5}
          strokeLinejoin="round"
        />

        {/* จุดยอดแต่ละทักษะ */}
        {dataPoints.map((p, i) => (
          <circle
            key={AXES[i].key}
            cx={p.x}
            cy={p.y}
            r={compact ? 4 : 5}
            fill="#F26522"
            stroke="#FFFFFF"
            strokeWidth={2}
          />
        ))}

        {/* ป้ายชื่อทักษะและเปอร์เซ็นต์ */}
        {AXES.map((axis) => {
          const labelPos = getRawPoint(axis.angleDeg, compact ? 1.36 : 1.32);
          const acc = accuracies[axis.key];
          return (
            <g key={`label-${axis.key}`}>
              <text
                x={labelPos.x}
                y={labelPos.y - 4}
                textAnchor="middle"
                className="fill-slate-700 font-bold"
                style={{ fontSize: compact ? "11px" : "12px" }}
              >
                {axis.label}
              </text>
              <text
                x={labelPos.x}
                y={labelPos.y + 11}
                textAnchor="middle"
                className="fill-[#F26522] font-extrabold"
                style={{ fontSize: compact ? "11px" : "12px" }}
              >
                {acc}%
              </text>
            </g>
          );
        })}
      </svg>

      {/* Legend สรุปจำนวนข้อที่ทำ */}
      {!compact && (
        <div className="mt-3 grid grid-cols-2 gap-2 w-full">
          {AXES.map((axis) => {
            const stat = skillStats[axis.key];
            const acc = accuracies[axis.key];
            return (
              <div
                key={axis.key}
                className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-xs"
              >
                <div>
                  <span className="font-bold text-slate-700">{axis.label}</span>
                  <span className="text-slate-400 ml-1">({axis.labelTh})</span>
                </div>
                <div className="font-extrabold text-[#F26522]">
                  {acc}%{" "}
                  <span className="text-[10px] font-medium text-slate-400">
                    ({stat.correct}/{stat.total})
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
