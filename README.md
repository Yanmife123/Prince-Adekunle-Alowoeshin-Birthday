# Dami’s Day

A Next.js birthday invitation with seat reservations and party wear orders.

## Run locally

Use Node.js 24. Run `npm install`, then `npm run dev` and open the local URL printed in the terminal. Use `npm run build` and `npm start` for a production run.

Update the honoree, event date, venue, dress code, capacity, and shop prices in `app/event.ts`. Replace the sample portrait and product images in `public/`. Set the event’s `sample` flag to false once the details are ready.

## Reservations and orders

The server records reservations and pay-at-pickup orders in `.data/celebration.sqlite`. For production, use a Node.js host with a persistent writable disk and set `BIRTHDAY_DATABASE_PATH` to a private location on that disk. Keep the database outside public directories.

The organizer can view the records with a SQLite client by querying the `submissions` table. Each row includes a reference, guest contact details, quantity, and submission time. Orders also record the item, applicable size, and total in naira. Guests see their confirmation and reference on the site.
