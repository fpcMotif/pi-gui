## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.

## 2024-05-30 - React.memo with Collections in Virtualized Lists
**Learning:** Found that `React.memo`'s default shallow equality is insufficient when components within virtualized lists receive dynamically recreated collection props (like `Set` or `Array`) from parent state changes (e.g., expanding/collapsing a specific item). This causes all items in the list to re-render, creating an O(N) performance bottleneck.
**Action:** When using `React.memo` with collection props, always provide a custom equality function (`arePropsEqual`) to evaluate the relevant values within the collection rather than the collection reference itself. When dealing with discriminated union types in this custom function, ensure explicit type narrowing of both `prevProps` and `nextProps`.
