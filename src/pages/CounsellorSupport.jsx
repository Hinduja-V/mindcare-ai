import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CounsellorSupport() {
  const navigate = useNavigate();

  const [city, setCity] = useState("");
  const [location, setLocation] = useState(null);

  const counsellors = {
    Chennai: [
      { name: "Mind & Brain Clinic", phone: "9876543210" },
      { name: "SCARF Mental Health Centre", phone: "9123456780" },
    ],
    Coimbatore: [
      { name: "Mind Care Psychology Centre", phone: "9988776655" },
      { name: "Ramakrishna Mental Wellness", phone: "9112233445" },
    ],
    Madurai: [
      { name: "Aravind Mental Health Unit", phone: "9001122334" },
    ],
    Salem: [
      { name: "Salem Mind Care Clinic", phone: "9123400011" },
    ],
    "Tiruchirappalli (Trichy)": [
      { name: "Trichy Mental Wellness Centre", phone: "9345601122" },
    ],
    Vellore: [
      { name: "CMC Psychiatry Department", phone: "9443300112" },
    ],
    Hosur: [
      { name: "Hosur Psychological Care", phone: "9080706050" },
    ],
    Erode: [
      { name: "RANM Mind Care", phone: "8122586208" },
      { name: "Gratia Counselling Centre", phone: "8015288123" },
    ],
    Tirunelveli: [
      { name: "Tirunelveli Mental Health Clinic", phone: "9003344556" },
    ],
    Dindigul: [
      { name: "Dindigul Wellness Centre", phone: "9090909090" },
    ],
  };

  const getLocation = () => {
    navigator.geolocation.getCurrentPosition((pos) => {
      setLocation({
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
      });
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-white p-6 flex flex-col items-center">

      {/* TITLE */}
      <h1 className="text-3xl font-bold text-blue-700 mb-2">
        🧠 Counsellor Support System
      </h1>

      <p className="text-gray-600 mb-6 text-center">
        Find mental health professionals across Tamil Nadu 🌿
      </p>

      {/* LOCATION BUTTON */}
      <button
        onClick={getLocation}
        className="mb-4 bg-green-500 text-white px-4 py-2 rounded-xl shadow hover:bg-green-600"
      >
        📍 Use My Current Location
      </button>

      {/* CITY SELECT */}
      <select
        className="p-3 border rounded-xl shadow-sm mb-6 w-72"
        onChange={(e) => setCity(e.target.value)}
      >
        <option value="">Select City</option>
        <option>Chennai</option>
        <option>Coimbatore</option>
        <option>Madurai</option>
        <option>Salem</option>
        <option>Tiruchirappalli (Trichy)</option>
        <option>Vellore</option>
        <option>Hosur</option>
        <option>Erode</option>
        <option>Tirunelveli</option>
        <option>Dindigul</option>
      </select>

      {/* LOCATION INFO */}
      {location && (
        <div className="text-xs text-gray-500 mb-4">
          📍 Lat: {location.lat.toFixed(2)} | Lng: {location.lng.toFixed(2)}
        </div>
      )}

      {/* COUNSELLORS */}
      {city && (
        <div className="bg-white shadow-lg rounded-2xl p-5 w-full max-w-md border">
          <h2 className="text-lg font-semibold text-blue-600 mb-3">
            🏥 Counsellors in {city}
          </h2>

          <div className="space-y-3">
            {counsellors[city]?.map((c, i) => (
              <div key={i} className="p-3 bg-blue-50 rounded-xl flex flex-col gap-2">

                <div className="font-medium text-gray-800">
                  {c.name}
                </div>

                <div className="flex gap-2">

                  <a
                    href={`tel:${c.phone}`}
                    className="bg-green-500 text-white px-3 py-1 rounded-lg text-sm"
                  >
                    📞 Call
                  </a>

                  <a
                    href={`https://www.google.com/maps/search/${c.name}`}
                    target="_blank"
                    className="bg-blue-500 text-white px-3 py-1 rounded-lg text-sm"
                  >
                    🗺️ Map
                  </a>

                  <button className="bg-purple-500 text-white px-3 py-1 rounded-lg text-sm">
                    💬 Chat
                  </button>

                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AI TIP */}
      <div className="mt-6 text-center text-sm text-gray-500 max-w-md">
        🧠 Tip: If you're stressed, try breathing exercise first before contacting support.
      </div>

      {/* 🔙 NAVIGATION BUTTONS */}
      <div className="mt-10 flex gap-4">
        <button
          onClick={() => navigate("/resources")}
          className="bg-gray-200 px-5 py-2 rounded-xl hover:bg-gray-300"
        >
          ← Back
        </button>

        <button
          onClick={() => navigate("/sos")}
          className="bg-green-500 text-white px-5 py-2 rounded-xl hover:bg-green-600"
        >
          Next →
        </button>
      </div>

    </div>
  );
}