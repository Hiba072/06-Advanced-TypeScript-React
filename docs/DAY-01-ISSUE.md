# Day 01: Assess and Migrate NexaOps Order Processing to Strict TypeScript

Local issue • Custom assessment

Operations staff need reliable customer lookups and order values. Unchecked nested input can corrupt reports or interrupt processing. Scope covers the Day 01 assessment, sample customers and products, order headers and item arrays. Assume fictional in-memory records and USD cents.

Accept when valid lookups and totals survive migration, cancelled value is excluded, malformed inputs return field errors, and unsafe arithmetic fails explicitly. Reproduce baseline cases, test boundaries and compare demo output. Log no sensitive input. Exclude UI, persistence, payments and stock changes.

Done after checks, evidence, student explanation, published issue branch and PR with engineer review.
