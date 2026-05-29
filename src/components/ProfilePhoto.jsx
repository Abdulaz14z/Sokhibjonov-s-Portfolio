import { useState } from "react";

const USER_PHOTO = "/profile.png";
const FALLBACK_PHOTO = "/profile.svg";

export function ProfilePhoto() {
  const [src, setSrc] = useState(USER_PHOTO);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <div className="photo-frame__fallback">AS</div>;
  }

  return (
    <img
      className="photo-frame__img"
      src={src}
      alt="Abdulaziz Sohibjonov"
      onError={() => {
        if (src === USER_PHOTO) {
          setSrc(FALLBACK_PHOTO);
        } else {
          setFailed(true);
        }
      }}
    />
  );
}
