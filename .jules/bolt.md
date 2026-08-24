## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.

## 2024-10-25 - Memoizing Wrapper Components
**Learning:** When applying React.memo to optimize list items, ensure that any wrapper components (e.g., MeasuredTimelineItem) are also memoized. Also, when writing custom equality functions for React.memo to ignore dynamically recreated collections on irrelevant item variants, completely skip the comparison of the collection (do not fallback to strict reference equality), while shallow comparing all other remaining props (e.g., using Object.keys) to future-proof the component against unexpected re-render failures. Explicitly narrow both the previous and next props (e.g., prev.item.kind !== 'tool' || next.item.kind !== 'tool') to prevent TypeScript typecheck errors when accessing type-specific properties.
**Action:** Apply memo on wrappers and construct custom equality functions that shallow compare using `Object.keys()` to remain resilient to prop additions, skipping irrelevant recreated collections.
