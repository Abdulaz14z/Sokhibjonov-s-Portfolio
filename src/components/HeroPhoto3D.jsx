import { ProfilePhoto } from "./ProfilePhoto.jsx";

export function HeroPhoto3D() {
  return (
    <div className="hero-photo-3d">
      <div className="hero-photo-3d__orbit hero-photo-3d__orbit--1" />
      <div className="hero-photo-3d__orbit hero-photo-3d__orbit--2" />
      <div className="hero-photo-3d__frame">
        <div className="hero-photo-3d__face hero-photo-3d__face--front photo-frame">
          <div className="photo-frame__media">
            <ProfilePhoto />
          </div>
          <div className="photo-frame__overlay" />
        </div>
        <div className="hero-photo-3d__face hero-photo-3d__face--edge hero-photo-3d__face--right" />
        <div className="hero-photo-3d__face hero-photo-3d__face--edge hero-photo-3d__face--bottom" />
      </div>
      <div className="hero-photo-3d__badge mono">3D</div>
    </div>
  );
}
