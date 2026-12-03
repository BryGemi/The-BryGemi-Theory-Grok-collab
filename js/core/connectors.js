/* BryGemi Platform v5 — connector registry (js/core/connectors.js)
 * Bryan's real connector set. Statuses are what the workspace record knows:
 * "connected" means the connector is connected in the Muse app (the docs
 * mark it connected; verify before relying on live data). This static
 * platform cannot hold credentials, so no card here pretends to connect —
 * each card says where the connection is actually managed.
 */
(function (global) {
  "use strict";

  var CONNECTED_NOTE = "Connected in the Muse app. This static platform cannot hold the credential — manage or disconnect the connection in Muse, not here.";
  var AVAILABLE_NOTE = "Available in Muse; connection status is not verified from this static platform. Connect in the Muse app — this card does not connect anything by itself.";

  function c(name, what, status, note) {
    return { name: name, what: what, status: status, note: note || (status === "connected" ? CONNECTED_NOTE : AVAILABLE_NOTE) };
  }

  global.BG_CONNECTORS = [
    c("Gmail", "Search, read, draft and send mail (two accounts connected), with per-message approval before anything sends.", "connected"),
    c("Google Calendar", "Read calendars and free/busy; schedule, change and cancel events.", "connected"),
    c("Google Docs", "Read, create and edit Google documents.", "connected"),
    c("Google Drive", "Find, upload, download, organize and share Drive files.", "connected"),
    c("Google Sheets", "Create, read and edit spreadsheets.", "connected"),
    c("GitHub", "Search and work with repositories, files, issues and pull requests (account BryGemi76).", "connected"),
    c("Facebook", "Read timelines, posts, groups and Marketplace; post as the user.", "connected"),
    c("Instagram", "Read profiles, posts and insights; publish posts, reels and stories.", "connected"),
    c("Instagram Messages", "Read, send and manage Instagram messages.", "connected"),
    c("IBM Quantum", "Run circuits on IBM Quantum hardware through its API. The key-file route is verified working (first hardware run 2026-11-17; usage check 2026-11-18); the stored-credential route is broken and is not retried.", "connected",
      "Connected via the API key-file route in the workspace. IBM answered case CS4593462 on 2026-11-19 and Bryan's full reply was submitted on 2026-11-27 — the case is In Progress. A live check on 2026-12-02 showed 372 of the 600 allowance seconds remaining (6.272093 RU); the window trails 28 days and has no hard reset."),
    c("Muse Mail", "Muse's own mailbox, for mail forwarded to Muse and mail Muse sends from its own address.", "connected"),
    c("Messenger", "Read, search and send Facebook Messenger messages, including Marketplace threads.", "available"),
    c("Threads", "Read profiles, posts and feeds; publish posts.", "available"),
    c("Spotify", "Search and play music, manage library and playlists.", "available"),
    c("Google Health Connect", "Read Android-synced health metrics, sleep and workouts.", "available"),
    c("Apple Health", "Read iPhone-synced Apple Health metrics, sleep and workouts.", "available"),
    c("Places Search", "Find physical places and businesses; read addresses, hours, ratings and reviews.", "available"),
    c("Duffel", "Search, book and cancel flights; reserve pay-at-pickup rental cars.", "available"),
    c("Expedia", "Search lodging, inspect room rates, book pay-now rates.", "available"),
    c("FlightAware", "Read flight schedules, live status, positions and airport activity.", "available"),
    c("Ticketmaster", "Find events, compare tickets and prices.", "available"),
    c("Instacart", "Find groceries and build a cart for delivery or pickup.", "available"),
    c("Shop Pay", "Pay with a card saved in the Shop Pay wallet after approving the purchase.", "available"),
    c("UCP", "Buy eligible catalog products through direct checkout with a connected wallet.", "available"),
    c("Shopify", "Run a Shopify store: products, inventory, orders, customers, reports.", "available"),
    c("Stripe", "Manage customers, products, payments, invoices and subscriptions for a merchant account.", "available"),
    c("Finances (Plaid)", "Read linked bank, card, loan and investment accounts, balances and transactions.", "available"),
    c("Meta Business Manager", "Read ad accounts, spend and results; price and create paused campaigns.", "available"),
    c("Shopping Search", "Search the product catalog across many merchants, with prices and images.", "available"),
    c("1Password", "Choose saved logins from the password manager to sign in within the Muse browser.", "available"),
    c("Tailscale", "Join the VM to the user's Tailscale or Headscale network and reach private services.", "available"),
    c("Uber Courier", "Estimate, book, track and cancel courier deliveries.", "available")
  ];
})(typeof window !== "undefined" ? window : globalThis);
