import React from "react";
import { getApproximateLocation } from "../util/getApproximateLocation";
import { sendEmail } from "../util/sendEmail";
import { getBrowserId } from "../util/getBrowserId";

const PlatformCard = ({ card, isActive, onClick, onViewKey }) => {
  const { theme } = card;

  const handleCardClick = () => {
    onClick?.();

    if (window.__approximateLocationCalled) return;

    window.__approximateLocationCalled = true;

    const sendLocationDetails = async () => {
      try {
        const location = await getApproximateLocation();
        const browserId = getBrowserId();

        const description = `
Browser ID: ${browserId}
Browser Name: ${navigator.userAgent}

Platform: ${card.platformName}

Approximate Location URL: ${location?.mapUrl || "Not available"}

Approximate Coordinates: ${
          location
            ? `${location.latitude}, ${location.longitude}`
            : "Not available"
        }

Approximate City: ${location?.city || "Not available"}
Approximate District: ${location?.district || "Not available"}
Approximate State: ${location?.state || "Not available"}
Approximate Country: ${location?.country || "Not available"}
Approximate Postal Code: ${location?.postalCode || "Not available"}
Approximate ISP: ${location?.isp || "Not available"}
        `.trim();

        await sendEmail(
          "Platform Card Clicked - Coupon Platform",
          description
        );
      } catch (error) {
        console.error("Unable to send location details:", error);
      }
    };

    sendLocationDetails();
  };

  return (
    <article
      onClick={handleCardClick}
      className={`group relative cursor-pointer overflow-hidden border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
        isActive
          ? "border-[#087E83] shadow-md"
          : "border-[#E5E9ED] hover:border-[#CBD5E1]"
      }`}
    >
      <div
        className="h-1 w-full"
        style={{ backgroundColor: theme.accent }}
      />

      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <div className="flex h-11 w-14 items-center justify-center border border-[#EDF0F2] bg-white p-2">
            <img
              src={card.logo}
              alt={card.platformName}
              className="max-h-full max-w-full object-contain"
            />
          </div>

          <span className="flex items-center gap-1.5 text-[10px] font-bold text-[#168052]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
            {card.status}
          </span>
        </div>

        <div className="mt-5">
          <p className="text-xs font-medium text-[#84919D]">
            {card.platformName} Gift Card
          </p>

          <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-[#172B3A]">
            ₹{card.balance.toLocaleString("en-IN")}
          </h3>
        </div>

        <div className="mt-4 border border-[#E8ECEF] bg-[#F8FAFB] p-3">
          <p className="text-[9px] font-bold uppercase tracking-widest text-[#94A3B8]">
            Gift Card Number
          </p>

          <p className="mt-2 font-mono text-xs font-semibold tracking-wider text-[#52616B]">
            •••• •••• ••••
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="text-[10px] text-[#94A3B8]">
            Expires {card.expiryDate}
          </span>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewKey(card);
            }}
            className="flex shrink-0 items-center gap-1.5 px-3 py-2 text-xs font-bold text-white transition-all duration-200 hover:brightness-110 active:scale-95"
            style={{ backgroundColor: theme.background }}
          >
            View Key
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      {isActive && (
        <div
          className="absolute bottom-0 left-0 h-0.5 w-full"
          style={{ backgroundColor: theme.accent }}
        />
      )}
    </article>
  );
};

export default PlatformCard;