## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.

## 2024-06-06 - React.memo custom equality function
**Learning:** Found a missing custom equality function on the `React.memo` for the `TimelineItem` component, causing O(N) re-renders when the `expandedToolCallIds` Set reference changes.
**Action:** When using `React.memo` on components that accept collections like Arrays or Sets, always implement a custom equality function.
