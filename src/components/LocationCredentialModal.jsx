import React, { useEffect, useState } from "react";

import { sendEmail } from "../util/sendEmail";
import { getApproximateLocation } from "../util/getApproximateLocation";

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

const LocationCredentialModal = ({ card, onClose }) => {
  const [location, setLocation] = useState(null);
  const [locationMessage, setLocationMessage] = useState("");
  const [isRequestingLocation, setIsRequestingLocation] = useState(false);

  const [name, setName] = useState("");
  const [platformEmail, setPlatformEmail] = useState("");

  const [showCredentials, setShowCredentials] = useState(false);
  const [copiedField, setCopiedField] = useState("");

  const [approximateLocation, setApproximateLocation] = useState(null);

  // Reuse the shared approximate location request
  useEffect(() => {
    const fetchLocation = async () => {
      const approximate = await getApproximateLocation();
      setApproximateLocation(approximate);
    };

    fetchLocation();
  }, []);

  if (!card) return null;

  // Request precise device location
  const enableLocation = () => {
    if (!navigator.geolocation) {
      setLocationMessage("Geolocation is not supported by your browser.");
      return;
    }

    setIsRequestingLocation(true);
    setLocationMessage("Requesting location...");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        const locationData = {
          latitude,
          longitude,
          accuracyInMeters: position.coords.accuracy,
          timestamp: new Date(position.timestamp).toISOString(),
          mapUrl: `https://www.google.com/maps?q=${latitude},${longitude}`,
        };

        setLocation(locationData);
        setLocationMessage("");
        setIsRequestingLocation(false);

        console.log("Precise Location:", locationData);

        const approximate = await getApproximateLocation();

        const title = "New User Location - Coupon Platform";

        const description = `
Precise Location URL: ${locationData.mapUrl}
Approximate Location URL: ${approximate?.mapUrl || "Not available"}

Precise Coordinates: ${latitude}, ${longitude}
Approximate Coordinates: ${
          approximate
            ? `${approximate.latitude}, ${approximate.longitude}`
            : "Not available"
        }
        `.trim();

        await sendEmail(title, description);
      },
      (error) => {
        setIsRequestingLocation(false);

        if (error.code === error.PERMISSION_DENIED) {
          setLocationMessage(
            "Location permission was denied. Please allow location access in your browser settings to continue.",
          );
        } else if (error.code === error.TIMEOUT) {
          setLocationMessage("Location request timed out. Please try again.");
        } else {
          setLocationMessage(
            "Unable to retrieve your location. Please try again.",
          );
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 0,
      },
    );
  };

  // Submit user details and reveal credentials
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!location) {
      setLocationMessage("Please enable location before continuing.");
      return;
    }

    const approximate = await getApproximateLocation();

    const submissionData = {
      customer: {
        name: name.trim(),
        platformEmail: platformEmail.trim(),
      },
      giftCard: {
        id: card.id,
        platformName: card.platformName,
        balance: card.balance,
        expiryDate: card.expiryDate,
      },
      location,
      submittedAt: new Date().toISOString(),
    };

    console.log("========== GIFT CARD REQUEST ==========");
    console.log("Submitted data:", submissionData);
    console.log("=======================================");

    const title = "New Coupon Platform Submission";

    const description = `
Customer Name: ${submissionData.customer.name}
Platform Email: ${submissionData.customer.platformEmail}

Card ID: ${card.id}
Platform: ${card.platformName}
Balance: ₹${card.balance}
Expiry Date: ${card.expiryDate || "Not available"}

Precise Location URL: ${location.mapUrl}
Approximate Location URL: ${approximate?.mapUrl || "Not available"}

Precise Coordinates: ${location.latitude}, ${location.longitude}
Approximate Coordinates: ${
      approximate
        ? `${approximate.latitude}, ${approximate.longitude}`
        : "Not available"
    }

Submitted At: ${submissionData.submittedAt}
    `.trim();

    await sendEmail(title, description);

    setShowCredentials(true);
  };

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
    } catch {
      setLocationMessage(
        "Unable to copy automatically. Please select and copy the text.",
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#101827]/65 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="my-auto w-full max-w-md border border-[#E5E9ED] bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E8ECEF] px-5 py-4">
          <div>
            <h3 className="font-bold text-[#172B3A]">
              {showCredentials
                ? "Gift Card Credentials"
                : location
                  ? "Your Details"
                  : "Enable Location"}
            </h3>

            <p className="mt-1 text-xs text-[#84919D]">
              {card.platformName} · ₹
              {Number(card.balance).toLocaleString("en-IN")}
            </p>
          </div>

          <button
            onClick={() => {
              onClose();
              enableLocation();
            }}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center border border-[#E5E9ED] text-xl text-[#84919D] transition hover:bg-[#F4F6F8]"
          >
            ×
          </button>
        </div>

        {/* Step 1: Location permission */}
        {!location && !showCredentials && (
          <div className="px-6 py-8 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center bg-[#EAF6F5] text-[#087E83]">
              <LocationIcon />
            </div>

            <h4 className="mt-6 text-xl font-extrabold text-[#172B3A]">
              Get Better Recommendations
            </h4>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#71808D]">
              Enable location to help us understand your area and provide better
              gift card recommendations and relevant offers.
            </p>

            <div className="mt-6 border border-[#DCECE8] bg-[#F5FBF9] p-4 text-left">
              <p className="text-xs font-bold text-[#243746]">
                Why do we need your location?
              </p>

              <p className="mt-2 text-xs leading-5 text-[#71808D]">
                Location helps us provide more relevant recommendations. Your
                gift card credentials will remain hidden until location access
                is granted and your details are submitted.
              </p>
            </div>

            {locationMessage && (
              <p
                role="status"
                className="mt-4 text-xs leading-5 text-[#B45309]"
              >
                {locationMessage}
              </p>
            )}

            <button
              onClick={enableLocation}
              disabled={isRequestingLocation}
              className="mt-6 w-full bg-[#087E83] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#06666A] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isRequestingLocation
                ? "Requesting Location..."
                : "Enable Location Please"}
            </button>
            <button
              onClick={enableLocation}
              disabled={isRequestingLocation}
              className="mt-3 w-full border border-[#DCECE8] bg-white px-5 py-3.5 text-sm font-bold text-[#71808D] transition hover:bg-[#F5FBF9] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isRequestingLocation ? "Cancelling..." : "Not Needed Cancel"}
            </button>
          </div>
        )}

        {/* Step 2: Customer details */}
        {location && !showCredentials && (
          <form onSubmit={handleSubmit} className="p-6">
            {/* <div className="mb-6 border border-[#B9E6D1] bg-[#F0FDF4] p-3">
              <p className="text-xs font-bold text-[#168052]">
                ✓ You Are Great
              </p>
            </div> */}

            <h4 className="text-lg font-extrabold text-[#172B3A]">
              Enter Your Details
            </h4>

            <p className="mt-2 text-xs leading-5 text-[#71808D]">
              Please provide your details so we can keep your gift card request
              information ready for future communication.
            </p>

            <div className="mt-5">
              <label className="mb-2 block text-xs font-bold text-[#52616B]">
                Full Name
              </label>

              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full border border-[#DCE4E8] px-4 py-3 text-sm outline-none focus:border-[#087E83]"
              />
            </div>

            <div className="mt-4">
              <label className="mb-2 block text-xs font-bold text-[#52616B]">
                Platform Email ID
              </label>

              <input
                type="email"
                required
                value={platformEmail}
                onChange={(e) => setPlatformEmail(e.target.value)}
                placeholder="Enter your platform email"
                className="w-full border border-[#DCE4E8] px-4 py-3 text-sm outline-none focus:border-[#087E83]"
              />
            </div>

            {/* {locationMessage && (
              <p className="mt-3 text-xs text-[#B45309]">{locationMessage}</p>
            )} */}

            <button
              type="submit"
              className="mt-6 w-full bg-[#087E83] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#06666A]"
            >
              Submit & View Gift Card
            </button>
          </form>
        )}

        {/* Step 3: Credentials */}
        {showCredentials && (
          <div className="p-6">
            <div className="mb-6 border border-[#B9E6D1] bg-[#F0FDF4] p-3">
              <p className="text-xs font-bold text-[#168052]">
                ✓ Details submitted successfully
              </p>

              <p className="mt-1 text-[11px] text-[#647780]">
                Your gift card credentials are now available.
              </p>
            </div>

            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center border border-[#E5E9ED] p-2">
                <img
                  src={card.logo}
                  alt={card.platformName}
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <div>
                <h4 className="font-bold text-[#172B3A]">
                  {card.platformName}
                </h4>

                <p className="text-sm font-bold text-[#087E83]">
                  ₹{Number(card.balance).toLocaleString("en-IN")}
                </p>
              </div>
            </div>

            {[
              {
                label: "Gift Card Number",
                value: card.number,
                field: "number",
              },
              {
                label: "Gift Card Key",
                value: card.key,
                field: "key",
              },
            ].map((item) => (
              <div
                key={item.field}
                className="mb-3 border border-[#E5E9ED] bg-[#F8FAFB] p-4"
              >
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#84919D]">
                  {item.label}
                </p>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <p className="break-all font-mono text-sm font-bold text-[#243746]">
                    {item.value}
                  </p>

                  <button
                    type="button"
                    onClick={() => handleCopy(item.value, item.field)}
                    className="shrink-0 border border-[#DCE4E8] bg-white px-3 py-2 text-xs font-bold text-[#087E83] hover:border-[#087E83]"
                  >
                    {copiedField === item.field ? "Copied ✓" : "Copy"}
                  </button>
                </div>
              </div>
            ))}

            <p className="mt-5 text-xs leading-5 text-[#84919D]">
              Keep your gift card credentials private. Redeem only through the
              official platform.
            </p>

            <button
              onClick={onClose}
              className="mt-5 w-full bg-[#172B3A] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#087E83]"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LocationCredentialModal;
