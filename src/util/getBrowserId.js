const STORAGE_KEY = "coupon_platform_browser_id";

export const getBrowserId = () => {
  try {
    let browserId = localStorage.getItem(STORAGE_KEY);

    if (!browserId) {
      browserId = crypto.randomUUID();
      localStorage.setItem(STORAGE_KEY, browserId);
    }

    return browserId;
  } catch (error) {
    console.error("Unable to get Browser ID:", error);
    return "Not available";
  }
};