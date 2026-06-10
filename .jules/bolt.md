## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.

## 2024-06-10 - Custom equality functions for dynamically recreated props in React.memo
**Learning:** Default shallow equality in `React.memo` fails when parent components dynamically recreate collection props (like `Set` or `Array`) on each render. In this case, `expandedToolCallIds` is a `Set` that gets recreated when tool calls are toggled, causing the `TimelineItem` components to undergo an O(N) re-render even though only a single item's visual state actually changed.
**Action:** When using `React.memo` for components with dynamically recreated collection props passed to list items, always provide a custom equality function. Ensure you handle type narrowing explicitly when dealing with discriminated union types in the equality function.
