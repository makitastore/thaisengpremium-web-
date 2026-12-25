/** Business rules and company details shown across the site. */
export const site = {
  name: "Thai Seng Premium Merchandise",
  tagline: "Branded Makita Gear for our wholesalers around the world",
  company: "Thai Seng International (Thailand) Co., Ltd.",
  addressLines: [
    "9/57, 9/58, Moo.3, Tambol Bangsao Thong,",
    "Bangsao Thong, Samutprakarn 10570 Thailand",
  ],
  tel: "+66-2-182-8901",
  phone: "+66 2 136 2701",
  email: "premium@thaiseng.in.th",
  supportEmail: "premiumgoods@thaiseng.in.th",
  mapQuery: "Thai Seng International Bangsao Thong Samutprakarn",
};

export const terms = {
  currencyPrefix: "US $",
  incoterm: "FOB Bangkok",
  /** Handling fee charged when the order subtotal is below the threshold. */
  handlingFee: 100,
  handlingFeeThreshold: 3000,
  quotationValidityDays: 15,
  paymentDays: 30,
};

export const recipientOptions = ["Dealer", "User", "Ordinary Person", "Other"];
export const situationOptions = [
  "Promotion",
  "Exhibition",
  "Demonstration",
  "Give Away",
  "Special Gift",
  "Other",
];

export const sampleCarriers = ["DHL", "FedEx", "UPS", "TNT", "Other"];

/** Issuer block printed on quotations (from the quotation PDF the old site generated). */
export const quotationIssuer = {
  name: "Thai Seng International (Thailand) Co., Ltd.",
  lines: [
    "178,178/1-2, BANGPLEE INDUSTRIAL ESTATE MOO.17 TAMBOL BANGSAO THONG, AMPHUR BANGSAO THONG,",
    "SAMUTPRAKARN THAILAND 10570",
    "Tel : 02-136-2701-4 Fax : 02-136-2705",
  ],
};
