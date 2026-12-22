# The German A1 Pass

One payment opens the rest of German A1; call minutes are the only thing that runs out. Built on 22 December 2026, **switched off**, and not yet tested with a real store. The reasoning and the numbers are in the owner's private business model note.

## What a learner gets

|                              | Free                                   | With the Pass                                      |
| ---------------------------- | -------------------------------------- | -------------------------------------------------- |
| Scenes and checkpoints       | Part 1: Scenes 1 to 5 and Checkpoint 1 | All 27 scenes, 4 checkpoints and the practice exam |
| Story episodes               | 1 to 5                                 | All                                                |
| Writing feedback             | No                                     | Yes, within the daily safety limit                 |
| Review, listening, placement | Yes                                    | Yes                                                |
| Live calls                   | One call, up to 4 minutes              | 60 minutes; packs of 30 more                       |

## How it works

- **The app's switch** is `EXPO_PUBLIC_VOKA_PASS=1`. Without it nothing is locked and the Pass is not shown. The rules are in `src/features/pass/access.ts`; lessons, stories and writing past Part 1 lead to `src/app/pass.tsx`.
- **The server's switch** is `voka_pass_config`. While `enabled` is false, calls work as before (one free call per scene).
- **Only the server unlocks.** `_shared/pass.ts` asks RevenueCat about the signed-in account and stores each purchase in `voka_purchases`. The phone keeps the last answer, so the Pass works offline.
- **The Pass** counts while RevenueCat shows the `german_a1` entitlement, which a refund removes. **A pack** counts while RevenueCat lists it. RevenueCat does not document whether a refunded pack leaves that list, so check this with a test refund.
- **Calls are charged by the second** from connecting to ending, oldest purchase first, never past the five-minute limit or the time left. A database trigger on the call's lease does it, so a crashed app or the cleanup job charges the same way. A free call that drops in its first 30 seconds is given back.
- **Used seconds belong to the purchase.** Restoring to another account, or deleting an account and buying nothing new, does not refill them.
- **The website APK cannot sell.** Without a RevenueCat key the Pass screen sends the learner to Google Play.

## Set it up (owner)

1. **Play Console:** developer account, payments profile, and a store build for `com.asjadali.voka` on a test track. New personal accounts need 12 testers for 14 days before production.
2. **One-time products** in Play Console:

   | Product                   | Price                                                | Countries                     |
   | ------------------------- | ---------------------------------------------------- | ----------------------------- |
   | `german_a1_pass`          | US$39.99 (US$29.99 at launch)                        | All except Pakistan and India |
   | `german_a1_pass_regional` | about PKR 3,499 and INR 999                          | Pakistan and India only       |
   | `call_minutes_30`         | US$5.99, with your own prices for Pakistan and India | All                           |

3. **RevenueCat:** connect the Play app with its service credentials and developer notifications. Add the three products. Mark both Pass products **non-consumable** and `call_minutes_30` **consumable**. Attach only the two Pass products to an entitlement called `german_a1`. Put all three in the current offering. Set restore behaviour to **Transfer to new App User ID**.
4. **Secrets**, in Supabase only: `REVENUECAT_SECRET_API_KEY`, `REVENUECAT_WEBHOOK_AUTH` (at least 32 random characters) and `REVENUECAT_WEBHOOK_SIGNING_SECRET`. Point a signed RevenueCat webhook at `https://<project>.supabase.co/functions/v1/revenuecat-webhook`.
5. **Deploy:** the database change and `realtime-session` went live on 22 December 2026, with the Pass off. Still to deploy: `npx supabase functions deploy subscription-status revenuecat-webhook`.
6. **Products in the database** (SQL editor):

   ```sql
   insert into public.voka_pass_products (store, product_id, kind, call_seconds) values
     ('play_store', 'german_a1_pass', 'pass', 3600),
     ('play_store', 'german_a1_pass_regional', 'pass', 1800),
     ('play_store', 'call_minutes_30', 'minutes', 1800);
   update public.voka_pass_config set enabled = true, sales_enabled = true;
   ```

7. **The build:** set `EXPO_PUBLIC_REVENUECAT_ANDROID_API_KEY` (the public `goog_` key) and `EXPO_PUBLIC_VOKA_PASS=1` in the EAS environment.

Do 6 before 7. A build with the switch on while the server is off would lock Part 2 with nothing to buy.

To pause sales, set `sales_enabled = false`; owners keep everything. Never delete a product that has been sold: the database refuses, because owners would lose it.

Raise `global_daily` for `voice` in `voka_ai_budget_config` as learners arrive. It is 50 calls a day for everyone together, which paying learners would also run into.

## Checks

- `bash scripts/test-subscriptions-db.sh`: buying, repeats, late answers, charging, dropped calls, transfer, refund, guests and deleted accounts, on a throwaway local database.
- `npx jest tests/pass`: reading RevenueCat's answer, buying, restoring, the screen, and what is free.
- `npm run test:e2e:pass`: the locks in a build with the switch on.

Before the first sale, on a phone from the Play test track: buy, cancel, a slow card, a pack, a call that uses minutes, reinstall and restore, a second account, and a refund of the Pass and of a pack.

## Later: Vokeno Plus

When A2 and B1 are true levels, a subscription for every course with 30 call minutes a month. The earlier subscription code still sits on the server, switched off (`docs/subscriptions.md`). It gives daily allowances, so it needs changing to monthly minutes first.
