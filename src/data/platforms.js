
export const platforms = [
  {
    id: "amazon",
    name: "Amazon",
    logo: "/amazonLogo.png",
    theme: {
      background: "#232F3E",
      accent: "#FF9900",
      muted: "#F5A623",
      light: "#FFF4E5",
    },
    cards: [
      { id: "AMZ01", number: "AMZN-9284-5612", key: "AMZ-KEY-7845", balance: 100, expiryDate: "31 Dec 2026", status: "Available" },
      { id: "AMZ02", number: "AMZN-7821-4590", key: "AMZ-KEY-9214", balance: 250, expiryDate: "15 Jan 2027", status: "Available" },
      { id: "AMZ03", number: "AMZN-4521-8930", key: "AMZ-KEY-6132", balance: 500, expiryDate: "20 Feb 2027", status: "Available" },
      { id: "AMZ04", number: "AMZN-1928-6754", key: "AMZ-KEY-3481", balance: 750, expiryDate: "10 Mar 2027", status: "Available" },
      { id: "AMZ05", number: "AMZN-6352-1849", key: "AMZ-KEY-5621", balance: 1000, expiryDate: "25 Mar 2027", status: "Available" },
      { id: "AMZ06", number: "AMZN-8193-2467", key: "AMZ-KEY-7392", balance: 2000, expiryDate: "30 Apr 2027", status: "Available" },
    ],
  },
  {
    id: "flipkart",
    name: "Flipkart",
    logo: "/flipkartLogo.jpg",
    theme: {
      background: "#123B78",
      accent: "#FFE500",
      muted: "#A9C9FF",
      light: "#EFF5FF",
    },
    cards: [
      { id: "FLP01", number: "FLPK-9284-5612", key: "FLP-KEY-7845", balance: 100, expiryDate: "31 Dec 2026", status: "Available" },
      { id: "FLP02", number: "FLPK-7821-4590", key: "FLP-KEY-9214", balance: 200, expiryDate: "15 Jan 2027", status: "Available" },
      { id: "FLP03", number: "FLPK-4521-8930", key: "FLP-KEY-6132", balance: 400, expiryDate: "20 Feb 2027", status: "Available" },
      { id: "FLP04", number: "FLPK-1928-6754", key: "FLP-KEY-3481", balance: 600, expiryDate: "10 Mar 2027", status: "Available" },
      { id: "FLP05", number: "FLPK-6352-1849", key: "FLP-KEY-5621", balance: 1200, expiryDate: "25 Mar 2027", status: "Available" },
      { id: "FLP06", number: "FLPK-8193-2467", key: "FLP-KEY-7392", balance: 2000, expiryDate: "30 Apr 2027", status: "Available" },
    ],
  },
  {
    id: "myntra",
    name: "Myntra",
    logo: "/myntraLogo.jpg",
    theme: {
      background: "#282C3F",
      accent: "#FF3F6C",
      muted: "#FBA6BC",
      light: "#FFF0F4",
    },
    cards: [
      { id: "MYN01", number: "MYN-9284-5612", key: "MYN-KEY-7845", balance: 150, expiryDate: "31 Dec 2026", status: "Available" },
      { id: "MYN02", number: "MYN-7821-4590", key: "MYN-KEY-9214", balance: 300, expiryDate: "15 Jan 2027", status: "Available" },
      { id: "MYN03", number: "MYN-4521-8930", key: "MYN-KEY-6132", balance: 500, expiryDate: "20 Feb 2027", status: "Available" },
      { id: "MYN04", number: "MYN-1928-6754", key: "MYN-KEY-3481", balance: 800, expiryDate: "10 Mar 2027", status: "Available" },
      { id: "MYN05", number: "MYN-6352-1849", key: "MYN-KEY-5621", balance: 1500, expiryDate: "25 Mar 2027", status: "Available" },
      { id: "MYN06", number: "MYN-8193-2467", key: "MYN-KEY-7392", balance: 2000, expiryDate: "30 Apr 2027", status: "Available" },
    ],
  },
  {
    id: "meesho",
    name: "Meesho",
    logo: "/meeshoLogo.jpg",
    theme: {
      background: "#581B42",
      accent: "#F43397",
      muted: "#F5A6D0",
      light: "#FFF0F8",
    },
    cards: [
      { id: "MEE01", number: "MESH-9284-5612", key: "MEE-KEY-7845", balance: 100, expiryDate: "31 Dec 2026", status: "Available" },
      { id: "MEE02", number: "MESH-7821-4590", key: "MEE-KEY-9214", balance: 250, expiryDate: "15 Jan 2027", status: "Available" },
      { id: "MEE03", number: "MESH-4521-8930", key: "MEE-KEY-6132", balance: 450, expiryDate: "20 Feb 2027", status: "Available" },
      { id: "MEE04", number: "MESH-1928-6754", key: "MEE-KEY-3481", balance: 700, expiryDate: "10 Mar 2027", status: "Available" },
      { id: "MEE05", number: "MESH-6352-1849", key: "MEE-KEY-5621", balance: 1000, expiryDate: "25 Mar 2027", status: "Available" },
      { id: "MEE06", number: "MESH-8193-2467", key: "MEE-KEY-7392", balance: 1800, expiryDate: "30 Apr 2027", status: "Available" },
    ],
  },
];

export const giftCards = platforms.flatMap((platform) =>
  platform.cards.map((card) => ({
    ...card,
    platformId: platform.id,
    platformName: platform.name,
    logo: platform.logo,
    theme: platform.theme,
  }))
);
