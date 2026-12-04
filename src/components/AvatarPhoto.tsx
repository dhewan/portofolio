"use client";

import { useState } from "react";
import { profile } from "@/data/portfolioData";

export default function AvatarPhoto() {
  const [failed, setFailed] = useState(false);
  const showPhoto = profile.photoUrl && !failed;

  return (
    <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-full bg-sand shadow-card ring-2 ring-sand-border ring-offset-2 ring-offset-cream sm:h-28 sm:w-28">
      {showPhoto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={profile.photoUrl}
          alt={profile.fullName}
          className="h-full w-full object-cover object-[50%_15%]"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center font-mono text-xl font-semibold text-forest">
          {profile.initials}
        </div>
      )}
    </div>
  );
}
