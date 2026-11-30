
let locationRequest = null;

export const getApproximateLocation = () => {
  if (!locationRequest) {
    locationRequest = (async () => {
      try {
        const response = await fetch("https://ipapi.co/json/");

        if (!response.ok) {
          throw new Error(`IP API error: ${response.status}`);
        }

        const data = await response.json();

        if (data.latitude == null || data.longitude == null) {
          throw new Error("Location coordinates unavailable");
        }

        const latitude = Number(data.latitude);
        const longitude = Number(data.longitude);

        if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
          throw new Error("Invalid location coordinates");
        }

        const location = {
          latitude,
          longitude,
          mapUrl: `https://www.google.com/maps?q=${latitude},${longitude}`,
          city: data.city || null,
          district: null,
          state: data.region || null,
          stateCode: data.region_code || null,
          country: data.country_name || null,
          countryCode: data.country_code || null,
          postalCode: data.postal || null,
          timezone: data.timezone || null,
          isp: data.org || null,
          fullAddress: [
            data.city,
            data.region,
            data.postal,
            data.country_name,
          ]
            .filter(Boolean)
            .join(", ") || null,
        };

        console.log("Approximate Location:", location);

        return location;
      } catch (error) {
        console.error("Approximate location failed:", error);
        return null;
      }
    })().catch((error) => {
      console.error("Location request failed:", error);
      return null;
    });

    locationRequest = locationRequest.then((result) => {
      if (!result) {
        locationRequest = null;
      }

      return result;
    });
  }

  return locationRequest;
};
