
import React from "react";

const PlatformCard = ({ card, isActive, onClick, onViewKey }) => {
  const { theme } = card;

  return (
    <article
      onClick={onClick}
      className={`group relative cursor-pointer overflow-hidden border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
        isActive
          ? "border-[#087E83] shadow-md"
          : "border-[#E5E9ED] hover:border-[#CBD5E1]"
      }`}
    >
      {/* Brand top strip */}
      <div
        className="h-1 w-full"
        style={{ backgroundColor: theme.accent }}
      />

      <div className="p-4 sm:p-5">

        {/* Header */}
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

        {/* Details */}
        <div className="mt-5">
          <p className="text-xs font-medium text-[#84919D]">
            {card.platformName} Gift Card
          </p>

          <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-[#172B3A]">
            ₹{card.balance.toLocaleString("en-IN")}
          </h3>
        </div>

        {/* Card number */}
        <div className="mt-4 border border-[#E8ECEF] bg-[#F8FAFB] p-3">
          <p className="text-[9px] font-bold uppercase tracking-widest text-[#94A3B8]">
            Gift Card Number
          </p>

          <p className="mt-2 font-mono text-xs font-semibold tracking-wider text-[#52616B]">
            •••• •••• ••••
          </p>
        </div>

        {/* Footer */}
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

      {/* Active indicator */}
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
