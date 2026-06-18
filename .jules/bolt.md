## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.

## 2024-05-18 - React.memo custom equality function for Sets
**Learning:** In the `ConversationTimeline`, `expandedToolCallIds` is a `Set` that gets dynamically recreated on every item toggle. Passing this `Set` directly to `React.memo(TimelineItem)` without a custom equality function breaks memoization, causing every item in the virtualized list to re-render (O(N) cost).
**Action:** When using `React.memo` with components that receive newly allocated collection props (like `Set` or `Array`) from their parent, explicitly provide an `arePropsEqual` function. This function must check if the *specific* item is affected by the collection change, rather than just comparing the collection references, to preserve the memoization benefits.
