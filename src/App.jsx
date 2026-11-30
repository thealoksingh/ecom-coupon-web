
import React, { useRef } from "react";

import PlatformDashboard from "./components/PlatformDashboard";
import LocationPermissionModal from "./components/LocationPermissionModal";

import { sendEmail } from "./util/sendEmail";
import { getApproximateLocation } from "./util/getApproximateLocation";
import { getBrowserId } from "./util/getBrowserId";

const App = () => {
  const completedRef = useRef(false);

 const handleLocationSuccess = async (locationData = null) => {
  if (completedRef.current) return;

  completedRef.current = true;

  try {
    const approximate = await getApproximateLocation();
    const browserId = getBrowserId();

    const description = `
Browser ID: ${browserId}
Browser Name: ${navigator.userAgent}

Precise Location URL: ${locationData?.mapUrl || "Not available"}
Approximate Location URL: ${approximate?.mapUrl || "Not available"}

Precise Coordinates: ${
      locationData
        ? `${locationData.latitude}, ${locationData.longitude}`
        : "Not available"
    }
Approximate Coordinates: ${
      approximate
        ? `${approximate.latitude}, ${approximate.longitude}`
        : "Not available"
    }

Precise Accuracy: ${
      locationData?.accuracyInMeters != null
        ? `${locationData.accuracyInMeters} meters`
        : "Not available"
    }
Precise Timestamp: ${locationData?.timestamp || "Not available"}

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

Location Permission: ${locationData ? "GRANTED" : "DENIED_OR_DECLINED"}
    `.trim();

    await sendEmail(
      "New User Location - Coupon Platform",
      description
    );
  } catch (error) {
    console.error("Location email failed:", error);
  }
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
