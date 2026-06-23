## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.

## 2024-05-18 - Missing Custom Equality Function for React.memo
**Learning:** Found an instance where `React.memo` was used on a component (`TimelineItem`) without a custom equality function, despite it accepting a dynamic collection prop (`expandedToolCallIds` Set). Since the Set is recreated on parent renders to trigger updates, the default shallow equality comparison of `React.memo` would always return `false` for unchanged items, causing O(N) unnecessary re-renders across the entire virtualized list anyway.
**Action:** When using `React.memo` with dynamically recreated collections (Sets, Arrays), always provide a custom equality function. Ensure to explicitly ignore the collection prop for items that don't need it, or properly evaluate changes if they do, to preserve the memoization optimization.
