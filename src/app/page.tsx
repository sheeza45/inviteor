"use client";

import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-10 max-w-2xl w-full text-center">
        {/* Event Thumbnail */}
        <Image
          src="/event-thumb.jpg" // 👉 apni image "public/event-thumb.jpg" me save karo
          alt="Event Thumbnail"
          width={500}
          height={300}
          className="rounded-xl shadow-md mx-auto"
        />

        {/* Event Title */}
        <h1 className="text-4xl font-bold mt-6 text-gray-800">
          🎉 Sheeza’s Birthday Bash
        </h1>
        <p className="text-gray-600 mt-2 text-lg">
          You are invited to celebrate this special day with us! ✨
        </p>

        {/* Event Details */}
        <div className="mt-6 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-6 shadow">
          <p className="text-lg text-gray-800">
            📅 <strong>Date:</strong> 25th September 2025
          </p>
          <p className="text-lg text-gray-800 mt-2">
            📍 <strong>Venue:</strong> Sheeza’s House, Lahore
          </p>
          <p className="text-lg text-gray-800 mt-2">
            🕒 <strong>Time:</strong> 7:00 PM onwards
          </p>
        </div>

        {/* RSVP Button */}
        <div className="mt-8">
          <a
            href="#"
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg shadow-lg text-lg transition"
          >
            RSVP Now
          </a>
        </div>

        {/* Footer */}
        <footer className="mt-10 text-sm text-gray-500">
          © {new Date().getFullYear()} Sheeza’s Event. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
