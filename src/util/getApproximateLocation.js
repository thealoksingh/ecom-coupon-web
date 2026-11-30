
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
          throw new Error("Coordinates unavailable");
        }

        const latitude = data.latitude;
        const longitude = data.longitude;

        const location = {
          latitude,
          longitude,
          mapUrl: `https://www.google.com/maps?q=${latitude},${longitude}`,
        };

        console.log("Approximate Location:", location);

        return location;
      } catch (error) {
        console.error("Approximate location failed:", error);
        return null;
      }
    })();
  }

  return locationRequest;
};
