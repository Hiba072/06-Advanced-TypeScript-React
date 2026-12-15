# Exit ticket • Draft for student confirmation

## What changed?
A custom JS order exercise now has a strict counterpart, validated input, tested summaries and a local review branch.

## What failed?
Seeded inputs produced coercion, NaN and null exceptions. The migration rejects them. Sandbox registry access needed approval. The initial lint warning and five suggestions were resolved. No automated test failed.

## What did you learn?
Suggested wording to personalize after review — I can trace how unknown becomes an Order, explain why a type alone cannot validate JSON and show where safe integers can overflow.

## What risk remains?
Prices and unique IDs need an authoritative source. Human review, publication and engineer feedback are outstanding.
