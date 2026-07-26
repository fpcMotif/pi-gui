## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.

## 2024-05-18 - React.memo custom equality with dynamic collections
**Learning:** Adding `React.memo` is not enough when a list item component receives dynamically recreated collection props (like a `Set` of expanded IDs). The default shallow equality check will fail when a new `Set` is passed, leading to O(N) re-renders. A custom `arePropsEqual` function must explicitly check for changes within that collection.
**Action:** When using `React.memo` with dynamically recreated collections (Sets/Arrays), always provide a custom equality function and selectively narrow the collection comparison (e.g., checking only if the item's specific ID exists in the Set). Ensure you future-proof it by falling back to shallow equality for all other remaining props.
