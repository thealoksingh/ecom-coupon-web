
import React, { useMemo, useState } from "react";

import PlatformCard from "./PlatformCard";
import LocationCredentialModal from "./LocationCredentialModal";

import { platforms, giftCards } from "../data/platforms";

const PlatformDashboard = () => {
  const [selectedCard, setSelectedCard] = useState(giftCards[0]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [modalCard, setModalCard] = useState(null);

  // Filter gift cards based on selected platform
  const filteredCards = useMemo(() => {
    if (activeFilter === "all") return giftCards;

    return giftCards.filter(
      (card) => card.platformId === activeFilter
    );
  }, [activeFilter]);

  // Open credentials modal
  const openKeyModal = (card) => {
    setModalCard(card);
  };

  // Close credentials modal
  const closeModal = () => {
    setModalCard(null);
  };

  // Change platform filter
  const selectFilter = (filter) => {
    setActiveFilter(filter);

    const firstCard =
      filter === "all"
        ? giftCards[0]
        : giftCards.find((card) => card.platformId === filter);

    if (firstCard) {
      setSelectedCard(firstCard);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F6F8] text-[#172B3A]">

      {/* Header */}
      <header className="border-b border-[#E5E9ED] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">

          <img
            src="/appLogo.svg"
            alt="App Logo"
            className="h-14 w-14 object-contain"
          />

          <div className="hidden items-center gap-2 border border-[#B7E4C7] bg-[#F0FDF4] px-3 py-2 sm:flex">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
            </span>

            <span className="text-xs font-bold text-[#15803D]">
              Hurry! Selling Out Soon
            </span>
          </div>

        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">

        {/* Heading */}
        <section className="mb-9">
          <p className="mb-3 text-xs font-bold uppercase tracking-[2px] text-[#087E83]">
            Your Digital Collection
          </p>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Gift Card Dashboard
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-[#71808D]">
            Explore available gift cards from your favourite shopping
            platforms. Select a card to view its details.
          </p>
        </section>

        {/* Selected Card Overview */}
        <section className="mb-10 overflow-hidden border border-[#E2E8EC] bg-white shadow-sm">

          <div
            className="relative overflow-hidden p-6 text-white sm:p-8"
            style={{
              background: `linear-gradient(130deg, ${selectedCard.theme.background}, #101827)`,
            }}
          >
            <div
              className="absolute -right-16 -top-28 h-64 w-64 rounded-full border"
              style={{
                borderColor: `${selectedCard.theme.accent}35`,
              }}
            />

            <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center bg-white p-3">
                  <img
                    src={selectedCard.logo}
                    alt={selectedCard.platformName}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
                    Selected Gift Card
                  </p>

                  <h2 className="mt-1 text-2xl font-extrabold">
                    {selectedCard.platformName}
                  </h2>

                  <p className="mt-1 text-xs text-white/60">
                    Card ID: {selectedCard.id}
                  </p>
                </div>
              </div>

              <div className="sm:text-right">
                <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
                  Gift Card Value
                </p>

                <p className="mt-1 text-3xl font-extrabold">
                  ₹{Number(selectedCard.balance).toLocaleString("en-IN")}
                </p>

                <p className="mt-2 text-xs text-white/60">
                  Expires {selectedCard.expiryDate}
                </p>
              </div>

            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:px-8">

            <div>
              <p className="text-sm font-bold text-[#243746]">
                Gift Card Credentials
              </p>

              <p className="mt-1 text-xs text-[#84919D]">
                Your card number and key are protected.
              </p>
            </div>

            <button
              onClick={() => openKeyModal(selectedCard)}
              className="bg-[#087E83] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#06666A]"
            >
              View Gift Card Key →
            </button>

          </div>
        </section>

        {/* Available Gift Cards */}
        <section>

          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

            <div>
              <h2 className="text-lg font-bold">
                Available Gift Cards
              </h2>

              <p className="mt-1 text-xs text-[#84919D]">
                Choose a card to view its details.
              </p>
            </div>

            <span className="text-xs font-semibold text-[#087E83]">
              {filteredCards.length} Cards Available
            </span>

          </div>

          {/* Platform Filters */}
          <div className="mb-6 flex flex-wrap gap-2">
            {[
              { id: "all", name: "All Cards" },
              ...platforms.map((platform) => ({
                id: platform.id,
                name: platform.name,
              })),
            ].map((filter) => {
              const active = activeFilter === filter.id;

              return (
                <button
                  key={filter.id}
                  onClick={() => selectFilter(filter.id)}
                  className={`border px-4 py-2.5 text-xs font-bold transition-all ${
                    active
                      ? "border-[#087E83] bg-[#087E83] text-white"
                      : "border-[#E1E7EB] bg-white text-[#52616B] hover:border-[#087E83] hover:text-[#087E83]"
                  }`}
                >
                  {filter.name}
                </button>
              );
            })}
          </div>

          {/* Gift Card Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredCards.map((card) => (
              <PlatformCard
                key={card.id}
                card={card}
                isActive={selectedCard.id === card.id}
                onClick={() => setSelectedCard(card)}
                onViewKey={openKeyModal}
              />
            ))}
          </div>

        </section>

        {/* Footer */}
        <footer className="mt-14 border-t border-[#E1E6EA] pt-6 text-center">
          <p className="text-xs text-[#94A3B8]">
            © 2026 GiftVault. All rights reserved.
          </p>
        </footer>

      </main>

      {/* Reusable Location & Credential Modal */}
      {modalCard && (
        <LocationCredentialModal
          card={modalCard}
          onClose={closeModal}
        />
      )}

    </div>
  );
};

export default PlatformDashboard;
