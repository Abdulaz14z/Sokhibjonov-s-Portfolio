export function Scene3D() {
  return (
    <div className="scene-3d" aria-hidden="true">
      <div className="scene-3d__grid" />
      <div className="scene-3d__glow scene-3d__glow--1" />
      <div className="scene-3d__glow scene-3d__glow--2" />
      <div className="scene-3d__stage">
        {[
          { kind: "cube", size: "md", delay: "0s", x: "12%", y: "18%" },
          { kind: "octa", size: "md", delay: "-4s", x: "78%", y: "22%" },
          { kind: "pyramid", size: "md", delay: "-8s", x: "68%", y: "62%" },
          { kind: "ring", size: "md", delay: "-2s", x: "18%", y: "68%" },
          { kind: "cube", size: "sm", delay: "-6s", x: "48%", y: "38%" },
        ].map((shape) => (
          <div
            key={`${shape.kind}-${shape.size}-${shape.x}-${shape.y}`}
            className={`scene-3d__shape scene-3d__shape--${shape.kind} scene-3d__shape--${shape.size}`}
            style={{ left: shape.x, top: shape.y, animationDelay: shape.delay }}
          >
            <div className="scene-3d__shape-inner" />
          </div>
        ))}
      </div>
      <div className="scene-3d__particles">
        {Array.from({ length: 24 }, (_, i) => (
          <span key={i} className="scene-3d__particle" style={{ "--i": i }} />
        ))}
      </div>
    </div>
  );
}
