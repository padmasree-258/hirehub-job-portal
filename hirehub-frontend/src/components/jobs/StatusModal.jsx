import React from "react";

const Icon = ({ name, size = 18 }) => {
  const icons = {
    close: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    ),
    check: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
  };

  return icons[name] || null;
};

export default function StatusModal({ job, onClose }) {
  if (!job) return null;

  const steps = ["Applied", "Viewed", "Shortlisted", "Rejected"];

  const currentStep = (() => {
    switch ((job.status || "").toLowerCase()) {
      case "applied":
        return 1;
      case "viewed":
        return 2;
      case "shortlisted":
        return 3;
      case "rejected":
        return 4;
      default:
        return 1;
    }
  })();

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.72)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "min(680px,95vw)",
          background: "#1a1f35",
          border: "1px solid rgba(99,102,241,0.22)",
          borderRadius: 22,
          padding: "30px",
          boxShadow: "0 24px 64px rgba(0,0,0,0.55)",
          position: "relative",
        }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 18,
            right: 18,
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 8,
            padding: 7,
            color: "#64748b",
            cursor: "pointer",
          }}
        >
          <Icon name="close" />
        </button>

        {/* Header */}
        <h2
          style={{
            margin: 0,
            color: "#e2e8f0",
            fontSize: 24,
            fontWeight: 800,
          }}
        >
          {job.title || job.job_title}
        </h2>

        <p
          style={{
            margin: "6px 0 30px",
            color: "#818cf8",
            fontSize: 14,
          }}
        >
          {job.company_name || job.company}
        </p>

        {/* Timeline */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          {/* Base line */}
          <div
            style={{
              position: "absolute",
              top: 22,
              left: "8%",
              right: "8%",
              height: 2,
              background: "rgba(255,255,255,0.08)",
              zIndex: 1,
            }}
          />

          {/* Active line */}
          <div
            style={{
              position: "absolute",
              top: 22,
              left: "8%",
              width: `${((currentStep - 1) / (steps.length - 1)) * 84}%`,
              height: 2,
              background: "linear-gradient(135deg,#4f46e5,#7c3aed)",
              zIndex: 1,
              transition: "all 0.3s ease",
            }}
          />

          {steps.map((step, index) => {
            const stepNumber = index + 1;
            const completed = stepNumber < currentStep;
            const active = stepNumber === currentStep;

            return (
              <div
                key={step}
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  zIndex: 2,
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                    color: "#fff",
                    background: completed
                      ? "linear-gradient(135deg,#10b981,#059669)"
                      : active
                      ? "linear-gradient(135deg,#4f46e5,#7c3aed)"
                      : "#27304d",
                    boxShadow: active
                      ? "0 0 18px rgba(99,102,241,0.45)"
                      : "none",
                  }}
                >
                  {completed ? <Icon name="check" size={16} /> : stepNumber}
                </div>

                <p
                  style={{
                    marginTop: 12,
                    fontSize: 13,
                    fontWeight: active ? 700 : 500,
                    color:
                      active || completed ? "#e2e8f0" : "#64748b",
                  }}
                >
                  {step}
                </p>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div
          style={{
            marginTop: 32,
            padding: "14px 18px",
            borderRadius: 14,
            background: "rgba(99,102,241,0.08)",
            color: "#cbd5e1",
            fontSize: 14,
          }}
        >
          Current Status:{" "}
          <span style={{ color: "#818cf8", fontWeight: 700 }}>
            {job.status || "Applied"}
          </span>
        </div>
      </div>
    </div>
  );
}