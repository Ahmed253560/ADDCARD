# AHMED STORE — supplier and pricing notes

Last checked: 2026-12-31

## Pricing policy

Do not hard-code supplier prices as permanent retail prices. Fetch or verify the supplier's current SKU price immediately before accepting an order, then add the store margin and any payment/FX fees. Show the currency, region, package size, and timestamp of the quote.

Suggested calculation:

`retail_price = supplier_price + payment_fees + FX_cost + operating_cost + profit_margin`

For percentage markup:

`retail_price = supplier_price * (1 + markup_rate) + fixed_fees`

Never claim an order is confirmed until the supplier has accepted it. Never ask a customer for an app password; use player ID / UID where supported.

## Supplier candidates to evaluate

These are leads, not endorsements. Before depositing money, verify legal entity, support, refund policy, supported regions, exact product SKU, delivery method, API terms, and current price in a test account.

- RechargeGames reseller portal: https://rechargegame.games/en/reseller
  - Public catalog examples: Likee https://rechargegame.games/en/wholesale/likee ; Bigo Live https://rechargegame.games/en/wholesale/bigo-live ; Poppo Live https://rechargegame.games/en/wholesale/poppo-live ; Yalla Ludo https://rechargegame.games/en/wholesale/yalla-ludo
  - API documentation: https://rechargegame.games/en/api
  - Public terms say reseller accounts are for resellers/businesses and API keys must remain on a server. API access requires a deposit; confirm current terms before proceeding.
- TopNex B2B: https://topnex.co/
  - Advertises wholesale supply for 100+ live/social platforms, including Likee, TikTok, Bigo Live and Yalla; request an individual quote.
- PayCard Partners SoulChill catalog: https://partners.pay-card.shop/redeemable/soulchill?lang=en
  - Publicly lists SoulChill packages in SAR; confirm merchant onboarding, country coverage, API terms and current stock.
- PacketUP HUB SoulChill: https://packetuphub.com/en/catalog/soulchill
- PacketUP HUB Yalla: https://packetuphub.com/en/catalog/yalla
  - Public pages show supported denominations; reseller prices are shown after free account verification.

## Reference FX / USDT pricing

- CoinGecko API: https://www.coingecko.com/en/api
  - Use as a reference market price only, not as a guaranteed executable P2P quote.
- Binance P2P: https://p2p.binance.com/
  - Compare actual offers by payment method, merchant, order limits, completion rate and amount. Do not copy one ad as the universal rate.
- Never activate customer-facing USDT buy/sell or crypto payment functions for Türkiye without a qualified legal review and any required authorization. The CBRT regulation prohibits direct or indirect use of crypto assets in payments. CMB rules also govern crypto-asset service providers.

## Current storefront state

The static website is a presentation/catalog prototype. Prices are intentionally shown as "quote on request" until supplier accounts and verified price lists are available. Checkout, custody, crypto exchange, and supplier API calls are not enabled. Do not add supplier API keys to frontend files or public GitHub repositories; keep them in server-side secrets only.
