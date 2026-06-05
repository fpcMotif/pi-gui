## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.

## 2024-05-19 - React.memo with Sets in Virtualized Lists
**Learning:** Found that using `React.memo` on virtualized list items (like `TimelineItem`) fails if props include a dynamically generated collection (like `ReadonlySet`) from the parent. Since a new `Set` instance is created each time the parent updates, the default shallow equality comparison in `React.memo` fails, causing all items in the O(N) list to re-render.
**Action:** When passing sets or arrays to item components within large virtualized lists, provide a custom equality function for `React.memo` that specifically checks the item's state within the collection (e.g., `prevProps.expandedToolCallIds?.has(callId) === nextProps.expandedToolCallIds?.has(callId)`) instead of comparing the collection object directly.
