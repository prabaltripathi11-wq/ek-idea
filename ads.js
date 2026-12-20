// Ads settings. Ads stay OFF until enabled is true and both IDs are filled in.
// client: your AdSense publisher ID, like "ca-pub-1234567890123456"
// slot:   the ID of an ad unit you create in AdSense (a display unit works)
// layoutKey: only for an "In-feed" unit, the data-ad-layout-key from its code
// every:  show one ad after this many idea cards (only in the main feed)
window.ADS = {
  enabled: false,
  client: "",
  slot: "",
  layoutKey: "",
  every: 8
};
