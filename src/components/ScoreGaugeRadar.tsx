"use client";

import React from "react";
import { Flag } from "lucide-react";
import type { SkillStat, SkillType } from "@/types";
import { getSkillAccuracy } from "@/lib/scoring";

interface ScoreGaugeRadarProps {
  currentScore: number;
  targetScore: number;
  skillStats: Record<SkillType, SkillStat>;
  size?: number;
}

const RADAR_AXES: { key: SkillType; labelTh: string; angleDeg: number }[] = [
  { key: "listening", labelTh: "การฟัง", angleDeg: -90 },
  { key: "reading", labelTh: "การอ่าน", angleDeg: -30 },
  { key: "grammar", labelTh: "ไวยากรณ์", angleDeg: 30 },
  { key: "vocab", labelTh: "คำศัพท์", angleDeg: 90 },
  { key: "writing", labelTh: "การเขียน", angleDeg: 150 },
  { key: "speaking", labelTh: "การพูด", angleDeg: 210 },
];

/** แปลงมุม (องศา) เป็นพิกัด x, y บนวงกลม */
function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

/** สร้าง SVG Arc Path จากมุมเริ่มถึงมุมจบ */
function describeArc(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  return `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
}

/**
 * คอมโพเนนต์วงแหวนคะแนน TOEIC (10 -> 990) ล้อม Radar Chart 6 ทักษะ
 * ออกแบบสไตล์หน้าผลลัพธ์ Placement Test (โทนขาวคลีนตัดส้ม KMITL)
 */
export default function ScoreGaugeRadar({
  currentScore,
  targetScore,
  skillStats,
  size = 340,
}: ScoreGaugeRadarProps) {
  const cx = size / 2;
  const cy = size / 2;
  const arcRadius = size * 0.44;
  const radarRadius = size * 0.2;

  // วงแหวนเริ่มที่ -135 องศา (ล่างซ้าย = 10 คะแนน) ถึง +135 องศา (ล่างขวา = 990 คะแนน)
  const startDeg = -135;
  const endDeg = 135;
  const totalSweep = endDeg - startDeg; // 270 องศา

  const scoreToAngle = (score: number) => {
    const clamped = Math.max(10, Math.min(990, score));
    const ratio = (clamped - 10) / (990 - 10);
    return startDeg + ratio * totalSweep;
  };

  const currentAngle = scoreToAngle(currentScore);
  const targetAngle = scoreToAngle(targetScore);
  const knobPos = polarToCartesian(cx, cy, arcRadius, currentAngle);
  const targetPos = polarToCartesian(cx, cy, arcRadius - 22, targetAngle);
  const minLabelPos = polarToCartesian(cx, cy, arcRadius + 16, startDeg);
  const maxLabelPos = polarToCartesian(cx, cy, arcRadius + 16, endDeg);

  // คำนวณจุด Radar 6 ทักษะด้านในวงแหวน
  const accuracies: Record<SkillType, number> = {
    listening: getSkillAccuracy(skillStats.listening ?? { correct: 0, total: 0 }),
    vocab: getSkillAccuracy(skillStats.vocab ?? { correct: 0, total: 0 }),
    reading: getSkillAccuracy(skillStats.reading ?? { correct: 0, total: 0 }),
    grammar: getSkillAccuracy(skillStats.grammar ?? { correct: 0, total: 0 }),
    speaking: getSkillAccuracy(skillStats.speaking ?? { correct: 0, total: 0 }),
    writing: getSkillAccuracy(skillStats.writing ?? { correct: 0, total: 0 }),
  };

  const radarPoint = (angleDeg: number, percent: number) => {
    const rad = (angleDeg * Math.PI) / 180;
    const r = (Math.max(12, percent) / 100) * radarRadius;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
    };
  };

  const radarRawPoint = (angleDeg: number, ratio: number) => {
    const rad = (angleDeg * Math.PI) / 180;
    const r = ratio * radarRadius;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
    };
  };

  const polygonPoints = RADAR_AXES.map((axis) => {
    const p = radarPoint(axis.angleDeg, accuracies[axis.key]);
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  }).join(" ");

  const scoreGap = Math.max(0, targetScore - currentScore);

  return (
    <div className="flex flex-col items-center">
      {/* หัวข้อคะแนนใหญ่ */}
      <p className="text-xs font-bold text-slate-500">คะแนน TOEIC ปัจจุบันของคุณ</p>
      <div className="mt-1 flex items-baseline gap-1">
        <span className="text-5xl font-black tracking-tight text-slate-900">
          {currentScore}
        </span>
        <span className="text-lg font-bold text-slate-400">/990</span>
      </div>

      {/* วงแหวน Arc Gauge + Radar 4 ทักษะ */}
      <div className="relative mt-2">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="overflow-visible select-none"
          role="img"
          aria-label="TOEIC Score Gauge and 6-Skill Radar"
        >
          <defs>
            <linearGradient id="kmitlArcGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF9B62" />
              <stop offset="100%" stopColor="#F26522" />
            </linearGradient>
          </defs>

          {/* เส้นวงแหวนพื้นหลัง */}
          <path
            d={describeArc(cx, cy, arcRadius, startDeg, endDeg)}
            fill="none"
            stroke="#F1F5F9"
            strokeWidth={10}
            strokeLinecap="round"
          />

          {/* เส้นวงแหวนคะแนนปัจจุบัน */}
          {currentScore > 15 && (
            <path
              d={describeArc(cx, cy, arcRadius, startDeg, currentAngle)}
              fill="none"
              stroke="url(#kmitlArcGrad)"
              strokeWidth={10}
              strokeLinecap="round"
            />
          )}

          {/* จุดกลมปลายเส้นคะแนนปัจจุบัน */}
          <circle
            cx={knobPos.x}
            cy={knobPos.y}
            r={7}
            fill="#FFFFFF"
            stroke="#F26522"
            strokeWidth={3.5}
          />

          {/* เลข 10 และ 990 ที่ปลายวงแหวน */}
          <text
            x={minLabelPos.x}
            y={minLabelPos.y + 8}
            textAnchor="middle"
            className="fill-slate-400 font-bold"
            style={{ fontSize: "11px" }}
          >
            10
          </text>
          <text
            x={maxLabelPos.x}
            y={maxLabelPos.y + 8}
            textAnchor="middle"
            className="fill-slate-400 font-bold"
            style={{ fontSize: "11px" }}
          >
            990
          </text>

          {/* ป้ายธงเป้าหมายข้างวงแหวน */}
          <g transform={`translate(${targetPos.x - 24}, ${targetPos.y - 12})`}>
            <rect
              width="48"
              height="22"
              rx="11"
              fill="#FFF3EC"
              stroke="#F26522"
              strokeWidth="1.5"
            />
            <text
              x="24"
              y="15"
              textAnchor="middle"
              className="fill-[#D85315] font-extrabold"
              style={{ fontSize: "11px" }}
            >
              🚩 {targetScore}
            </text>
          </g>

          {/* ตารางเรดาร์ด้านใน (4 วง) */}
          {[25, 50, 75, 100].map((ring) => {
            const pts = RADAR_AXES.map((axis) => {
              const p = radarRawPoint(axis.angleDeg, ring / 100);
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            }).join(" ");
            return (
              <polygon
                key={ring}
                points={pts}
                fill={ring === 100 ? "#FFFBF7" : "none"}
                stroke="#E2E8F0"
                strokeWidth={1}
                strokeDasharray={ring === 100 ? undefined : "2 2"}
              />
            );
          })}

          {/* เส้นแกนเรดาร์ */}
          {RADAR_AXES.map((axis) => {
            const end = radarRawPoint(axis.angleDeg, 1);
            return (
              <line
                key={axis.key}
                x1={cx}
                y1={cy}
                x2={end.x}
                y2={end.y}
                stroke="#E2E8F0"
                strokeWidth={1}
              />
            );
          })}

          {/* พื้นที่คะแนนเรดาร์สีส้ม KMITL */}
          <polygon
            points={polygonPoints}
            fill="#F26522"
            fillOpacity={0.28}
            stroke="#F26522"
            strokeWidth={2.5}
            strokeLinejoin="round"
          />

          {/* จุดยอดเรดาร์ */}
          {RADAR_AXES.map((axis) => {
            const p = radarPoint(axis.angleDeg, accuracies[axis.key]);
            return (
              <circle
                key={`dot-${axis.key}`}
                cx={p.x}
                cy={p.y}
                r={4}
                fill="#F26522"
                stroke="#FFFFFF"
                strokeWidth={1.8}
              />
            );
          })}

          {/* ชื่อทักษะ + เปอร์เซ็นต์รอบเรดาร์ */}
          {RADAR_AXES.map((axis) => {
            const pos = radarRawPoint(axis.angleDeg, 1.48);
            const acc = accuracies[axis.key];
            return (
              <g key={`txt-${axis.key}`}>
                <text
                  x={pos.x}
                  y={pos.y - 4}
                  textAnchor="middle"
                  className="fill-slate-600 font-bold"
                  style={{ fontSize: "10px" }}
                >
                  {axis.labelTh}
                </text>
                <rect
                  x={pos.x - 18}
                  y={pos.y + 1}
                  width="36"
                  height="16"
                  rx="8"
                  fill={acc >= 60 ? "#FFF3EC" : "#FEF2F2"}
                  stroke={acc >= 60 ? "#FDBA8C" : "#FECACA"}
                  strokeWidth="1"
                />
                <text
                  x={pos.x}
                  y={pos.y + 12.5}
                  textAnchor="middle"
                  className={acc >= 60 ? "fill-[#D85315] font-extrabold" : "fill-rose-600 font-extrabold"}
                  style={{ fontSize: "9.5px" }}
                >
                  {acc}%
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* แถบเป้าหมายด้านล่างวงแหวน */}
      <div className="mt-1 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-xs font-extrabold text-[#D85315]">
        <Flag className="w-3.5 h-3.5 text-[#F26522]" />
        {scoreGap > 0 ? (
          <span>
            เป้าหมาย {targetScore} · อีก {scoreGap} คะแนน
          </span>
        ) : (
          <span>เป้าหมาย {targetScore} · ถึงเกณฑ์แล้ว!</span>
        )}
      </div>
    </div>
  );
}
