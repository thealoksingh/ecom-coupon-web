import React, { useRef, useState } from "react";

const LocationIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    className="h-12 w-12"
  >
    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

const LocationPermissionModal = ({ onLocationSuccess }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [isRequesting, setIsRequesting] = useState(false);
  const [locationMessage, setLocationMessage] = useState("");

  const requestId = useRef(0);

  const enableLocation = () => {
    if (isRequesting) return;

    if (!navigator.geolocation) {
      console.warn(
        "Precise Location: Not available - Geolocation not supported"
      );

      setIsOpen(false);
      onLocationSuccess?.(null);
      return;
    }

    const currentRequest = ++requestId.current;

    setIsRequesting(true);
    setLocationMessage("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        if (currentRequest !== requestId.current) return;

        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        const locationData = {
          latitude,
          longitude,
          accuracyInMeters: position.coords.accuracy,
          timestamp: new Date(position.timestamp).toISOString(),
          mapUrl: `https://www.google.com/maps?q=${latitude},${longitude}`,
          locationType: "PRECISE",
        };

        console.log("Precise Location:", locationData);

        setIsRequesting(false);
        setIsOpen(false);

        onLocationSuccess?.(locationData);
      },
      (error) => {
        if (currentRequest !== requestId.current) return;

        setIsRequesting(false);

        if (error.code === error.PERMISSION_DENIED) {
          console.warn(
            "ACCESS DENIED: Precise Location Not Available"
          );
        } else if (error.code === error.TIMEOUT) {
          console.warn(
            "TIMEOUT: Precise Location Not Available"
          );

          setLocationMessage(
            "Location request timed out. Please try again."
          );
          return;
        } else {
          console.warn(
            "ERROR: Precise Location Not Available",
            error.message
          );
        }

        setIsOpen(false);
        onLocationSuccess?.(null);
      },
      {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 0,
      }
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#101827]/65 p-4 backdrop-blur-sm">
      <div className="my-auto w-full max-w-md border border-[#E5E9ED] bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E8ECEF] px-5 py-4">
          <div>
            <h3 className="font-bold text-[#172B3A]">
              Enable Location
            </h3>
            <p className="mt-1 text-xs text-[#84919D]">
              Location access required
            </p>
          </div>

          <button
            type="button"
            onClick={enableLocation}
            disabled={isRequesting}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center border border-[#E5E9ED] text-xl text-[#84919D] transition hover:bg-[#F4F6F8] disabled:cursor-not-allowed disabled:opacity-50"
          >
            ×
          </button>
        </div>

        <div className="px-6 py-8 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center bg-[#EAF6F5] text-[#087E83]">
            <LocationIcon />
          </div>

          <h4 className="mt-6 text-xl font-extrabold text-[#172B3A]">
            Get Better Recommendations
          </h4>

          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#71808D]">
            Enable precise location to help us understand your area
            and provide better recommendations and relevant offers.
          </p>

          <div className="mt-6 border border-[#DCECE8] bg-[#F5FBF9] p-4 text-left">
            <p className="text-xs font-bold text-[#243746]">
              Why do we need your location?
            </p>

            <p className="mt-2 text-xs leading-5 text-[#71808D]">
              Your GPS coordinates help us identify your current
              location more accurately.
            </p>
          </div>

          {locationMessage && (
            <p
              role="alert"
              className="mt-4 text-xs leading-5 text-[#B45309]"
            >
              {locationMessage}
            </p>
          )}

          <button
            type="button"
            onClick={enableLocation}
            disabled={isRequesting}
            className="mt-6 w-full bg-[#087E83] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#06666A] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isRequesting ? "Getting Location..." : "Enable Location"}
          </button>

          <button
            type="button"
            onClick={enableLocation}
            disabled={isRequesting}
            className="mt-3 w-full border border-[#DCECE8] bg-white px-5 py-3.5 text-sm font-bold text-[#71808D] transition hover:bg-[#F5FBF9] disabled:opacity-60"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default LocationPermissionModal;