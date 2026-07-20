// Central place for business details.
export const SITE = {
  name: "Shree Khodiyar Plastic",
  phoneDisplay: "+91 98798 32254",
  phoneTel: "+919879832254",
  whatsappNumber: "919879832254",
  contacts: [
    { name: "Rahul Patel", phoneDisplay: "+91 85113 81540", phoneTel: "+918511381540" },
    { name: "Virendra Patel", phoneDisplay: "+91 98245 56983", phoneTel: "+919824556983" },
  ],
  address: {
    line1: "Warehouse, Kathwada GIDC",
    line2: "Ahmedabad, Gujarat 382415",
    city: "Ahmedabad",
    region: "Gujarat",
    country: "IN",
  },
  // Dispatch hub is Ahmedabad, Gujarat — but shipping coverage is nationwide.
  shippingScope: "Pan-India dispatch",
} as const;

export const whatsappHref = (
  msg = "Hi, I'm interested in acrylic sheets.",
  whatsappNumber: string = SITE.whatsappNumber
) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
