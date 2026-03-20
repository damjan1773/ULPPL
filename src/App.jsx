import { useState } from "react";

const workoutData = [
  {
    day: "Dan 1",
    title: "Upper",
    subtitle: "Strength Focus",
    color: "#C73E1D",
    exercises: [
      { name: "45° Incline Machine Press", sets: 3, reps: "8-10", earlyRpe: "~8-9", lastRpe: "10", rest: "3-5 min", subs: ["45° Incline DB Press", "45° Incline Barbell Press"] },
      { name: "Bottom-Half DB Flye", sets: 3, reps: "10-12", earlyRpe: "~8-9", lastRpe: "10", rest: "1-2 min", subs: ["Pec Deck", "Cable Crossover Ladder"] },
      { name: "Wide-Grip Pull-Up", sets: 3, reps: "10-12", earlyRpe: "~8-9", lastRpe: "10", rest: "2-3 min", subs: ["Wide-Grip Lat Pulldown", "Dual-Handle Lat Pulldown"] },
      { name: "Lean-In DB Lateral Raise", sets: 2, reps: "10-12", earlyRpe: "~8-9", lastRpe: "10", rest: "1-2 min", subs: ["High-Cable Cuffed Lateral Raise", "High-Cable Lateral Raise"] },
      { name: "Single-Arm DB Row", sets: 3, reps: "8-10", earlyRpe: "~8-9", lastRpe: "10", rest: "2-3 min", subs: ["Pendlay Deficit Row", "Smith Machine Row"] },
      { name: "DB Skull Crusher", sets: 3, reps: "10-12", earlyRpe: "~8-9", lastRpe: "10", rest: "1-2 min", subs: ["OH Cable Triceps Ext (Rope)", "OH Cable Triceps Ext (Bar)"] },
      { name: "Incline DB Stretch Curl", sets: 3, reps: "10-12", earlyRpe: "~8-9", lastRpe: "10", rest: "1-2 min", subs: ["Seated Super-Bayesian High Cable Curl", "Bayesian Cable Curl"] },
    ],
  },
  {
    day: "Dan 2",
    title: "Lower",
    subtitle: "Strength Focus",
    color: "#2D6A4F",
    exercises: [
      { name: "Nordic Ham Curl", sets: 3, reps: "10-12", earlyRpe: "~8-9", lastRpe: "10", rest: "1-2 min", subs: ["Seated Leg Curl", "Lying Leg Curl"] },
      { name: "High-Bar Back Squat", sets: 3, reps: "8-10", earlyRpe: "~8-9", lastRpe: "10", rest: "3-5 min", subs: ["DB Bulgarian Split Squat", "Smith Machine Squat"] },
      { name: "Cable Pull-Through", sets: 3, reps: "8-10", earlyRpe: "~8-9", lastRpe: "10", rest: "2-3 min", subs: ["Glute-Ham Raise", "45° Hyperextension"] },
      { name: "Sissy Squat", sets: 3, reps: "10-12", earlyRpe: "~8-9", lastRpe: "10", rest: "1-2 min", subs: ["Reverse Nordic", "Leg Extension"] },
      { name: "Standing Calf Raise", sets: 3, reps: "8-10", earlyRpe: "~8-9", lastRpe: "10", rest: "1-2 min", subs: ["Seated Calf Raise", "Leg Press Calf Press"] },
      { name: "Cable Crunch", sets: 3, reps: "10-12", earlyRpe: "~8-9", lastRpe: "10", rest: "1-2 min", subs: ["Decline Weighted Crunch", "Machine Crunch"] },
    ],
  },
  {
    day: "Dan 4",
    title: "Pull",
    subtitle: "Hypertrophy Focus",
    color: "#1B4965",
    exercises: [
      { name: "Pull-Up", sets: 3, reps: "10-12", earlyRpe: "~8-9", lastRpe: "10", rest: "2-3 min", subs: ["Lean-Back Machine Pulldown", "Lean-Back Lat Pulldown"] },
      { name: "Incline Chest-Supported DB Row", sets: 3, reps: "10-12", earlyRpe: "~8-9", lastRpe: "10", rest: "2-3 min", subs: ["Chest-Supported Machine Row", "Chest-Supported T-Bar Row"] },
      { name: "Meadows Row", sets: 3, reps: "12-15", earlyRpe: "~8-9", lastRpe: "10", rest: "2-3 min", subs: ["Arm-Out Single-Arm DB Row", "Elbows-Out Cable Row"] },
      { name: "Reverse Pec Deck", sets: 3, reps: "12-15", earlyRpe: "~8-9", lastRpe: "10", rest: "1-2 min", subs: ["Rope Face Pull", "1-Arm 45° Cable Rear Delt Flye"] },
      { name: "DB Shrug", sets: 3, reps: "12-15", earlyRpe: "~8-9", lastRpe: "10", rest: "1-2 min", subs: ["Machine Shrug", "Cable Paused Shrug-In"] },
      { name: "Hammer Preacher Curl", sets: 3, reps: "12-15", earlyRpe: "~8-9", lastRpe: "10", rest: "1-2 min", subs: ["DB Hammer Curl", "Cable Rope Hammer Curl"] },
      { name: "DB Preacher Curl", sets: 2, reps: "15-20", earlyRpe: "~8-9", lastRpe: "10", rest: "1-2 min", subs: ["Concentration Cable Curl", "DB Concentration Curl"] },
    ],
  },
  {
    day: "Dan 5",
    title: "Push",
    subtitle: "Hypertrophy Focus",
    color: "#9B2226",
    exercises: [
      { name: "DB Bench Press", sets: 3, reps: "10-12", earlyRpe: "~8-9", lastRpe: "10", rest: "3-5 min", subs: ["Barbell Bench Press", "Machine Chest Press"] },
      { name: "Machine Shoulder Press", sets: 3, reps: "10-12", earlyRpe: "~8-9", lastRpe: "10", rest: "2-3 min", subs: ["Cable Shoulder Press", "Seated DB Shoulder Press"] },
      { name: "Low-to-High Cable Crossover", sets: 3, reps: "12-15", earlyRpe: "~8-9", lastRpe: "10", rest: "1-2 min", subs: ["Bottom-Half DB Flye", "Bottom-Half Seated Cable Flye"] },
      { name: "Lean-In DB Lateral Raise", sets: 3, reps: "12-15", earlyRpe: "~8-9", lastRpe: "10", rest: "1-2 min", subs: ["High-Cable Cuffed Lateral Raise", "High-Cable Lateral Raise"] },
      { name: "Katana Triceps Extension", sets: 3, reps: "12-15", earlyRpe: "~8-9", lastRpe: "10", rest: "1-2 min", subs: ["DB Skull Crusher", "EZ-Bar Skull Crusher"] },
      { name: "DB Triceps Kickback", sets: 2, reps: "15-20", earlyRpe: "~8-9", lastRpe: "10", rest: "1-2 min", subs: ["Triceps Pressdown (Rope)", "Triceps Pressdown (Bar)"] },
      { name: "Long-Lever Plank", sets: 3, reps: "12-15", earlyRpe: "~8-9", lastRpe: "10", rest: "1-2 min", subs: ["Swiss Ball Rollout", "Ab Wheel Rollout"] },
    ],
  },
  {
    day: "Dan 6",
    title: "Legs",
    subtitle: "Hypertrophy Focus",
    color: "#6B4226",
    exercises: [
      { name: "DB Walking Lunge", sets: 3, reps: "10-12", earlyRpe: "~8-9", lastRpe: "10", rest: "2-3 min", subs: ["Leg Press", "Hack Squat"] },
      { name: "Nordic Ham Curl", sets: 3, reps: "12-15", earlyRpe: "~8-9", lastRpe: "10", rest: "1-2 min", subs: ["Lying Leg Curl", "Seated Leg Curl"] },
      { name: "DB Static Lunge", sets: 2, reps: "10-12", earlyRpe: "~8-9", lastRpe: "10", rest: "2-3 min", subs: ["Smith Machine Static Lunge", "Walking Lunge"] },
      { name: "Sissy Squat", sets: 3, reps: "12-15", earlyRpe: "~8-9", lastRpe: "10", rest: "1-2 min", subs: ["Reverse Nordic", "Leg Extension"] },
      { name: "Copenhagen Hip Adduction", sets: 3, reps: "12-15", earlyRpe: "~8-9", lastRpe: "10", rest: "1-2 min", subs: ["Cable Hip Adduction", "Machine Hip Adduction"] },
      { name: "Lateral Band Walk", sets: 3, reps: "12-15", earlyRpe: "~8-9", lastRpe: "10", rest: "1-2 min", subs: ["Cable Hip Abduction", "Machine Hip Abduction"] },
      { name: "Leg Press Calf Press", sets: 3, reps: "12-15", earlyRpe: "~8-9", lastRpe: "10", rest: "1-2 min", subs: ["Seated Calf Raise", "Standing Calf Raise"] },
    ],
  },
];

const intensityTechniques = {
  "Upper": { "Single-Arm DB Row": "Failure + LLPs" },
  "Lower": { "Nordic Ham Curl": "Failure + LLPs", "Standing Calf Raise": "Static Stretch (30s)" },
  "Pull": { "Meadows Row": "Failure + LLPs", "Reverse Pec Deck": "Myo-reps", "DB Preacher Curl": "Myo-reps" },
  "Push": { "Lean-In DB Lateral Raise": "Myo-reps", "DB Triceps Kickback": "Myo-reps" },
  "Legs": { "Nordic Ham Curl": "Failure + LLPs", "Sissy Squat": "Myo-reps", "Leg Press Calf Press": "Static Stretch (30s)" },
};

export default function App() {
  const [activeCard, setActiveCard] = useState(0);
  const [expandedEx, setExpandedEx] = useState(null);

  const workout = workoutData[activeCard];
  const techniques = intensityTechniques[workout.title] || {};

  return (
    <div style={{
      minHeight: "100vh",
      minHeight: "100dvh",
      background: "#0A0A0B",
      fontFamily: "'JetBrains Mono', 'SF Mono', 'Fira Code', monospace",
      color: "#E8E6E3",
      padding: "env(safe-area-inset-top, 16px) 16px 16px",
      maxWidth: 480,
      margin: "0 auto",
      WebkitTapHighlightColor: "transparent",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />

      {/* Navigation dots */}
      <div style={{ display: "flex", gap: 6, justifyContent: "center", marginBottom: 16, paddingTop: 8 }}>
        {workoutData.map((w, i) => (
          <button
            key={i}
            onClick={() => { setActiveCard(i); setExpandedEx(null); }}
            style={{
              width: activeCard === i ? 32 : 10,
              height: 10,
              borderRadius: 5,
              border: "none",
              background: activeCard === i ? workout.color : "#2A2A2E",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
          />
        ))}
      </div>

      {/* Card header */}
      <div style={{
        background: `linear-gradient(135deg, ${workout.color}22, ${workout.color}08)`,
        border: `1px solid ${workout.color}44`,
        borderRadius: 16,
        padding: "20px 20px 16px",
        marginBottom: 12,
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <div>
            <span style={{
              fontSize: 11,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: workout.color,
              fontWeight: 600,
            }}>{workout.day}</span>
            <h1 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 28,
              fontWeight: 700,
              margin: "4px 0 2px",
              color: "#F5F5F5",
            }}>{workout.title}</h1>
            <span style={{ fontSize: 12, color: "#888", fontWeight: 300 }}>{workout.subtitle}</span>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{
              fontSize: 24,
              fontWeight: 700,
              color: workout.color,
              fontFamily: "'Space Grotesk', sans-serif",
            }}>{workout.exercises.reduce((a, e) => a + e.sets, 0)}</div>
            <div style={{ fontSize: 10, color: "#666", letterSpacing: 1 }}>TOTAL SETS</div>
          </div>
        </div>

        <div style={{
          display: "flex",
          gap: 12,
          marginTop: 14,
          fontSize: 10,
          color: "#999",
          letterSpacing: 0.5,
        }}>
          <div style={{
            background: "#ffffff08",
            padding: "6px 10px",
            borderRadius: 6,
            border: "1px solid #ffffff0a",
          }}>
            <span style={{ color: "#ccc", fontWeight: 500 }}>EARLY RPE</span> ~8-9
          </div>
          <div style={{
            background: "#ffffff08",
            padding: "6px 10px",
            borderRadius: 6,
            border: "1px solid #ffffff0a",
          }}>
            <span style={{ color: "#ccc", fontWeight: 500 }}>LAST SET</span> 10
          </div>
          <div style={{
            background: "#ffffff08",
            padding: "6px 10px",
            borderRadius: 6,
            border: "1px solid #ffffff0a",
          }}>
            <span style={{ color: "#ccc", fontWeight: 500 }}>WEEK</span> 9
          </div>
        </div>
      </div>

      {/* Exercise list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {workout.exercises.map((ex, i) => {
          const technique = techniques[ex.name];
          const isExpanded = expandedEx === i;

          return (
            <div
              key={i}
              onClick={() => setExpandedEx(isExpanded ? null : i)}
              style={{
                background: isExpanded ? "#151517" : "#111113",
                border: `1px solid ${isExpanded ? workout.color + "33" : "#1E1E22"}`,
                borderRadius: 12,
                padding: "14px 16px",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  background: `${workout.color}18`,
                  color: workout.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 12,
                  fontWeight: 600,
                  flexShrink: 0,
                }}>{i + 1}</div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: "#E0DDD8",
                    lineHeight: 1.3,
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}>{ex.name}</div>
                  {technique && (
                    <span style={{
                      fontSize: 9,
                      letterSpacing: 1,
                      color: workout.color,
                      fontWeight: 600,
                      textTransform: "uppercase",
                      marginTop: 2,
                      display: "inline-block",
                    }}>{technique}</span>
                  )}
                </div>

                <div style={{ display: "flex", gap: 16, flexShrink: 0, alignItems: "center" }}>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#F5F5F5" }}>{ex.sets}</div>
                    <div style={{ fontSize: 8, color: "#666", letterSpacing: 1, marginTop: 1 }}>SETS</div>
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#F5F5F5" }}>{ex.reps}</div>
                    <div style={{ fontSize: 8, color: "#666", letterSpacing: 1, marginTop: 1 }}>REPS</div>
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 11, fontWeight: 500, color: "#999" }}>{ex.rest}</div>
                    <div style={{ fontSize: 8, color: "#666", letterSpacing: 1, marginTop: 1 }}>REST</div>
                  </div>
                </div>

                <div style={{
                  width: 20,
                  height: 20,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#555",
                  fontSize: 14,
                  transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.2s ease",
                  flexShrink: 0,
                }}>▾</div>
              </div>

              {isExpanded && (
                <div style={{
                  marginTop: 12,
                  paddingTop: 12,
                  borderTop: "1px solid #1E1E22",
                }}>
                  <div style={{
                    fontSize: 9,
                    letterSpacing: 2,
                    color: "#555",
                    marginBottom: 8,
                    fontWeight: 600,
                  }}>ZAMENE</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    {ex.subs.map((sub, j) => (
                      <div key={j} style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                      }}>
                        <div style={{
                          width: 20,
                          height: 20,
                          borderRadius: 6,
                          background: "#1A1A1D",
                          color: "#777",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 9,
                          fontWeight: 600,
                          flexShrink: 0,
                          border: "1px solid #252528",
                        }}>{j + 1}</div>
                        <span style={{
                          fontSize: 12,
                          color: "#AAA",
                          fontFamily: "'Space Grotesk', sans-serif",
                        }}>{sub}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer nav */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        marginTop: 16,
        padding: "0 4px",
      }}>
        <button
          onClick={() => { setActiveCard(Math.max(0, activeCard - 1)); setExpandedEx(null); }}
          style={{
            background: activeCard === 0 ? "#111113" : `${workout.color}15`,
            border: `1px solid ${activeCard === 0 ? "#1E1E22" : workout.color + "33"}`,
            color: activeCard === 0 ? "#444" : "#ccc",
            padding: "10px 20px",
            borderRadius: 10,
            fontSize: 12,
            fontWeight: 500,
            cursor: activeCard === 0 ? "default" : "pointer",
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >← Prethodni</button>
        <button
          onClick={() => { setActiveCard(Math.min(workoutData.length - 1, activeCard + 1)); setExpandedEx(null); }}
          style={{
            background: activeCard === workoutData.length - 1 ? "#111113" : `${workout.color}15`,
            border: `1px solid ${activeCard === workoutData.length - 1 ? "#1E1E22" : workout.color + "33"}`,
            color: activeCard === workoutData.length - 1 ? "#444" : "#ccc",
            padding: "10px 20px",
            borderRadius: 10,
            fontSize: 12,
            fontWeight: 500,
            cursor: activeCard === workoutData.length - 1 ? "default" : "pointer",
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >Sledeći →</button>
      </div>

      <div style={{
        textAlign: "center",
        marginTop: 12,
        marginBottom: 20,
        fontSize: 9,
        color: "#333",
        letterSpacing: 2,
      }}>BODYBUILDING TRANSFORMATION SYSTEM · W9 · RAMPING BLOCK</div>
    </div>
  );
}
