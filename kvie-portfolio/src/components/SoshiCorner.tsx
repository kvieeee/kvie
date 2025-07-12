import React from "react";
import { MusicGallery } from "./MusicGallery";
import InspirationJar from "./InspirationJar";

interface SoshiCornerProps {
  inspireIndex: number;
  onNewInspire: () => void;
}

export const SoshiCorner: React.FC<SoshiCornerProps> = ({ inspireIndex, onNewInspire }) => {
  return (
    <div className="soshi-corner">
      <div className="music-wrapper">
        <MusicGallery />
      </div>
      <div className="inspiration-wrapper">
        <InspirationJar inspireIndex={inspireIndex} />
        <button className="button" onClick={onNewInspire}>Refresh</button>
      </div>
    </div>
  );
};
