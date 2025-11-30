"use client";

import Link from "next/link";
import { useState } from "react";

export default function SeenMorePage() {
  const [photoMissing, setPhotoMissing] = useState(false);

  return (
    <div className="profile-shell">
      <section className="panel profile-panel">
        <div className="profile-photo">
          {!photoMissing ? (
            <img
              src="https://img5.pic.in.th/file/secure-sv1/image8ef3e789c19515e2.png"
              alt="Volrapol Kumpol"
              onError={() => setPhotoMissing(true)}
            />
          ) : (
            <div className="profile-photo--fallback">
              <p className="muted">
                Unable to load portrait. Check the provided URL.
              </p>
            </div>
          )}
        </div>
        <div className="profile-copy">
          <p className="eyebrow">Seen more</p>
          <h1>Volrapol Kumpol</h1>
          <ul>
            <li>Name: Volrapol Kumpol</li>
            <li>ID student: 6708719</li>
            <li>DIT student</li>
          </ul>
          <div className="profile-actions">
            <Link className="ghost" href="/">
              Back to home
            </Link>
            <Link className="ghost" href="/tasks/view">
              View gallery
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

