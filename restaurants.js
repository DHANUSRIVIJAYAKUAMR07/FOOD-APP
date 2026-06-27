import restaurantData from "./Restaurant.json";

/* Top Restaurant Chains */
export const topChains = restaurantData.slice(0, 5).map((item) => ({
  id: item.info.id,
  name: item.info.name,
  img: item.info.cloudinaryImageId
    ? `https://media-assets.swiggy.com/swiggy/image/upload/${item.info.cloudinaryImageId}`
    : "https://via.placeholder.com/400x280",
}));

/* All Restaurants */
export const restaurants = restaurantData.map((item) => ({
  id: item.info.id,
  name: item.info.name,
  tags: item.info.cuisines?.join(", ") || "",
  price: item.info.costForTwo || "₹300 for two",
  rating: item.info.avgRatingString || "4.0",
  time: item.info.sla?.slaString || "30 mins",
  img: item.info.cloudinaryImageId
    ? `https://media-assets.swiggy.com/swiggy/image/upload/${item.info.cloudinaryImageId}`
    : "https://via.placeholder.com/500x320",
}));

/* Help Page Data */
export const faqData = [
  {
    section: "Partner Onboarding",
    items: [
      {
        q: "I want to partner my restaurant with Food",
        a: "You can register your restaurant through our partner onboarding portal."
      },
      {
        q: "What documents are required?",
        a: "FSSAI, GST, PAN card and bank details are required."
      },
      {
        q: "How long does onboarding take?",
        a: "Usually 5–7 business days."
      }
    ]
  },
  {
    section: "Payments & Refunds",
    items: [
      {
        q: "When will I receive payment?",
        a: "Payments are settled weekly."
      },
      {
        q: "How do I raise a refund request?",
        a: "Use the Help section of the application."
      }
    ]
  }
];