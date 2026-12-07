/**
 * Homepage data that is the same in every language: links, client logos and
 * merchant reviews. Reviews are quoted word for word from the Shopify App
 * Store, so they are not translated. Translated copy lives in
 * `messages/home/<locale>.json`.
 */

export type Tool = "rest" | "disc" | "opt" | "bulk";
export const TOOLS: Tool[] = ["rest", "disc", "opt", "bulk"];

export const CALENDLY_URL = "https://calendly.com/efolisupport";
export const REVIEWS_URL = "https://apps.shopify.com/multivariants/reviews";

/** The page an App Store link sits on (its `utm_medium`). */
export type Medium = "homepage" | "features";

/** Shopify App Store link, tagged with the page and where on it the link was clicked. */
export function appStoreUrl(content: string, medium: Medium = "homepage"): string {
  return `https://apps.shopify.com/multivariants?ref=efolillc&utm_source=multivariants&utm_medium=${medium}&utm_content=${content}`;
}

/** Setup guides linked from the live demo, one per tab. */
export const GUIDES: Record<Tool, string> = {
  rest: "/academy/set-minimum-maximum-order-quantity",
  disc: "/academy/how-to-create-a-tiered-discount-set-in-multivariants",
  opt: "/academy/how-to-set-up-product-options",
  bulk: "/blog/shopify-bulk-order-form",
};

const MEDIA = "https://media.efoli.io/uploads/multivariants/2026-12/";

export type ClientLogo = {
  name: string;
  src: string;
  width: number;
  height: number;
  /** Client story slug under /clients-showcase, when there is one. */
  story?: string;
  /** "inv" turns a white logo black; "soft" darkens a pale one. */
  tone?: "inv" | "soft";
};

/** Client logo belt, in the order it scrolls. */
export const CLIENT_LOGOS: ClientLogo[] = [
  { name: "Singer", src: `${MEDIA}1796286685253-singer.webp`, width: 124, height: 42 },
  { name: "Crooks & Castles", src: `${MEDIA}1796284919090-crooks-og-core-logo-black.webp`, width: 98, height: 54, story: "crooks-and-castles-the-rise-of-luxury-wholesale-streetwear-in-ecommerce" },
  { name: "Heineken", src: `${MEDIA}1796286692449-he-logo-1-color-white.webp`, width: 150, height: 35, tone: "inv" },
  { name: "Accor", src: `${MEDIA}1796284921411-accor-logo-goldgraident.webp`, width: 86, height: 86, story: "accor-brand-store-bulk-orders-for-event-management" },
  { name: "Splunk", src: `${MEDIA}1796286690495-splunk-logo-white.webp`, width: 132, height: 40, tone: "inv" },
  { name: "Hankook Tires", src: `${MEDIA}1796284923674-hankook-competition-logo-web-small-5bc95229-505f-4.webp`, width: 156, height: 48, story: "hankook-tires" },
  { name: "Baseballism", src: `${MEDIA}1796286695265-baseballism-header-logo.webp`, width: 128, height: 45 },
  { name: "CBDfx", src: `${MEDIA}1796284925236-logo-cbdfx.webp`, width: 109, height: 47, story: "cbdfx-products" },
  { name: "Apollo Tyres", src: `${MEDIA}1796286698954-apollo-tyres-ltd-logo-lock-up-us-cmyk-white-72dpi-.webp`, width: 106, height: 50, tone: "inv" },
  { name: "Parlor Doughnuts", src: `${MEDIA}1796286701216-pd-corp-blue-round-logo.webp`, width: 68, height: 68 },
  { name: "BILLY Footwear", src: `${MEDIA}1796286697153-12.webp`, width: 133, height: 39 },
  { name: "Ace Carbon Steel", src: `${MEDIA}1796284927618-acecarbonsteel-com-2-85bcc845-995b-4be2-b131-af1fd.webp`, width: 93, height: 56, story: "ace-carbon-steel-a-pvf-ecommerce-business-success-story" },
  { name: "The Holy Donut", src: `${MEDIA}1796286705670-logo-1024-high-res.webp`, width: 68, height: 68 },
  { name: "Safety Glasses USA", src: `${MEDIA}1796286711127-sgusa-homepage-logo.webp`, width: 104, height: 51 },
  { name: "Gunpowder Original", src: `${MEDIA}1796286708877-gunpowder-star-logo-2-white-long-plain-original-72.webp`, width: 147, height: 36, tone: "inv" },
  { name: "Lisap Milano", src: `${MEDIA}1796286715394-lisap-logo.webp`, width: 92, height: 57 },
  { name: "Wildcraft Brewery", src: `${MEDIA}1796284929900-logo-4a318435-ae8a-49ec-846a-ab8e5e23a54c.webp`, width: 68, height: 68, story: "wildcraft-brewery-using-quick-ordering-app-on-shopify" },
  { name: "SUNLU", src: `${MEDIA}1796286717059-sunlu-store-logo-180x180-75dd6e85-0eec-4915-bae4-f.webp`, width: 72, height: 72 },
  { name: "Rhino Protective Wear", src: `${MEDIA}1796286718684-asset-2-2c5a38a0-4f8f-4eb7-9412-95f3ca6fdf66.webp`, width: 78, height: 66 },
  { name: "Emile et Rose", src: `${MEDIA}1796286720996-emile-et-rose-logo.webp`, width: 162, height: 32, tone: "soft" },
  { name: "Sok-It", src: `${MEDIA}1796286722809-sok-it-wholesale.webp`, width: 101, height: 51 },
  { name: "Fox by Ren", src: `${MEDIA}1796286726790-20231117131007.webp`, width: 90, height: 59 },
  { name: "Sierra Yarn", src: `${MEDIA}1796286728998-logo-sierra-yarn.webp`, width: 113, height: 47 },
];

/** The highlighted review above the scrolling wall. */
export const TOP_REVIEW = {
  quote:
    "We’ve actually been using MultiVariants Bulk Order B2B since we first launched our store, and it has consistently been the best bulk grid app out there. It’s reliable, easy for customers to use, and has always handled our catalog well.",
  more:
    "But what really impressed me recently was their willingness to go above and beyond when we needed a custom feature. I reached out with a request that wasn’t available in their standard setup, and instead of shutting it down, they offered a customization quote. we collaborated and moved forward with their quote. From there, the process was seamless. The communication has been excellent, and they made sure the final result was exactly what was needed. Because of their help, we now have special options for our customers that we didn’t have before, and it genuinely elevates our store’s capabilities. Their support has been awesome the entire way, and I can’t say enough good things about how easy they made the whole experience.",
  by: "Rhino Protective Wear",
  country: "United States",
  usage: "Over 1 year using the app",
  date: "September 24, 2026, Shopify App Store",
};

export type Review = { quote: string; by: string; meta: string; date: string };

/** The scrolling review wall. */
export const REVIEWS: Review[] = [
  {
    quote:
      "we are using MultiVariants for long now, and there was never any issue. For the first time, today we had an issue when the product zoom was overlapping with the multi variants grid displayed by the app and it was ackward for our customers. We reached out support and explained the issue, shared the product page and screenshots of the issue... They got access into store and rectified this within a few minutes. We really appreciate their prompt and comprehensive resolution.",
    by: "Balali's Vishalam",
    meta: "India. Over 3 years using the app.",
    date: "July 23, 2026",
  },
  {
    quote:
      "We've had an excellent experience with the MultiVariants Bulk Order app. The app has been a key part of our new Shopify website and has allowed us to offer exactly the product options we needed for our bulk T-shirt printing business. What really sets MultiVariants apart is the customer support. Every question we had was answered quickly, professionally and with genuine care.",
    by: "My Needs Are Simple",
    meta: "United Kingdom. About 1 month using the app.",
    date: "July 10, 2026",
  },
  {
    quote:
      "Exactly what we needed for wholesale ordering. This app has been an absolute game changer for our business. We needed a way to enforce incremental quantities for bulk/wholesale orders, and this does it perfectly. It gave us the flexibility to sell in structured quantities without any workarounds or compromises. What really sets it apart though is the support. Their customer service has been outstanding—fast, knowledgeable, and genuinely helpful. They even went above and beyond to make custom adjustments to fit our specific needs, which is rare to find. If you’re running wholesale or need controlled quantity ordering, this app is a no-brainer. Highly recommend.",
    by: "Roast To Order Coffee",
    meta: "United States. About 21 hours using the app.",
    date: "March 24, 2026",
  },
  {
    quote:
      "This is a great app, I am able to save money by removing multiple other apps I was using and manage it all in one place. I needed some assistance and used their live chat feature, Zaina was able to get it all sorted out quickly",
    by: "Magenta Branding",
    meta: "Canada. About 11 hours using the app.",
    date: "September 23, 2026",
  },
  {
    quote:
      "Great support! The team patiently helped resolve my problem promptly. It has been an amazing experience and I feel really confident using this app. Highly recommended!",
    by: "jayo3d",
    meta: "Hong Kong SAR. Over 1 year using the app.",
    date: "November 7, 2026",
  },
  {
    quote:
      "I like how they have a live chat, I was googling some questions that I couldnt find the answer to and was able to speak to a person real quick. Iftakher was responsive, quick, and knew his way around the app to help get the results I was looking for. I love this app for the support, its hard to find that in this current AI age lol",
    by: "Black Cat MFG",
    meta: "United States. 8 months using the app.",
    date: "September 11, 2026",
  },
  {
    quote:
      "Great app. We have a complicated matrix of which products we can and can't sell in specific quantities, and this app was exactly the tool we needed to manage it. The support team has also been helpful whenever we have needed to reach out to them. Overall, great app and great experience with it.",
    by: "Lemonade Gluten Free Bakery",
    meta: "Canada. Over 4 years using the app.",
    date: "February 26, 2026",
  },
  {
    quote:
      "I had a great experience with the support team. They helped me solve an issue with the unit calculation that I had been struggling with, and they were very patient throughout the process. What I really appreciated was that they didn’t just fix the issue — they also gave me some helpful suggestions on how I could improve my setup and make the app work better for my store.",
    by: "Jeanius",
    meta: "United States. About 6 hours using the app.",
    date: "August 25, 2026",
  },
  {
    quote:
      "Customer service was quick and helpful. They resolved my questions easily and with detailed explanations. Thank you",
    by: "LTD CAD Wholesale Blue Sky Clothing",
    meta: "Canada. About 1 year using the app.",
    date: "October 8, 2026",
  },
  {
    quote:
      "This app has been a life saver! It's exactly what we have been looking for for years! Excited to use it on our store. Support team is great and very quick and helpful.",
    by: "Cinco Tees",
    meta: "United States. 29 days using the app.",
    date: "September 23, 2026",
  },
  {
    quote:
      "The support team is very responsive and quick to help. They accurately identified the issue we were experiencing and provided helpful suggestions along the way. We really appreciate their efficient and professional service!",
    by: "Tecbears 3D Store",
    meta: "Hong Kong SAR. 8 months using the app.",
    date: "November 17, 2026",
  },
  {
    quote:
      "This app is exactly what we were looking for. I got immediate support and help from their team; Hasan was very helpful. I'm looking forward to using this app! Great job guys!",
    by: "Kettle Corn Fundraising",
    meta: "United States. About 1 hour using the app.",
    date: "August 19, 2026",
  },
  {
    quote:
      "The app is working beautifully and the support was super fast and I got exactly what I needed! Totally worth the money!",
    by: "Pepper and Ollie",
    meta: "United States. 2 months using the app.",
    date: "October 22, 2026",
  },
  {
    quote:
      "We had a few questions at startup and they logged a call straight away, thanks so much for the speedy service to get us onboard!",
    by: "Perham Prints",
    meta: "United Kingdom. About 3 hours using the app.",
    date: "September 15, 2026",
  },
  {
    quote:
      "Support provided is efficient, clear and very helpful",
    by: "Good Grain Bakery",
    meta: "United Kingdom. 13 days using the app.",
    date: "October 20, 2026",
  },
  {
    quote:
      "Lovely app - works great, nice support.",
    by: "Vollera FlexCo",
    meta: "Austria. 3 months using the app.",
    date: "November 13, 2026",
  },
  {
    quote:
      "Just started with this app, but so far support has been great.",
    by: "Gifts Are Blue",
    meta: "United States. About 6 hours using the app.",
    date: "November 4, 2026",
  },
  {
    quote:
      "Fast and excellent support! I asked for help with my store and they responded instantly!",
    by: "Esadental",
    meta: "Italy. About 1 hour using the app.",
    date: "November 10, 2026",
  },
  {
    quote:
      "Excellent customer service, thanks for all your help! :)",
    by: "Buccaneer Group",
    meta: "United Kingdom. 1 day using the app.",
    date: "October 16, 2026",
  },
];
