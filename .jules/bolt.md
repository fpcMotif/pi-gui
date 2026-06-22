## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.

## 2024-05-18 - React.memo with Collections in TimelineItem
**Learning:** Adding `React.memo` to a component within a large list is insufficient if the component receives dynamically created collections (like a `Set` of expanded IDs) from its parent. Because the `Set` reference changes whenever *any* item is toggled, default shallow equality fails and all components still re-render, creating an O(N) re-render cycle instead of O(1).
**Action:** When using `React.memo` for list items dependent on dynamically recreated collection props, provide a custom equality function that derives the item-specific state and explicitly ignores the collection reference. Furthermore, explicitly ignore the collection prop for item variants (like generic messages) that do not use it to ensure they stay memoized.
