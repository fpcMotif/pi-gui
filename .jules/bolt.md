## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.
## 2025-02-27 - Memoize MeasuredTimelineItem
**Learning:** Found a missing React.memo on the MeasuredTimelineItem wrapper component. Applying React.memo only to the inner `TimelineItem` is insufficient because when the collection props (e.g. `expandedToolCallIds`) change, the wrapper `MeasuredTimelineItem` re-renders and forces re-renders of the child components, defeating the optimization on large virtualized lists.
**Action:** When applying `React.memo` to optimize list items, always ensure that any wrapper components (e.g., `MeasuredTimelineItem` surrounding `TimelineItem`) are also memoized and handle prop comparisons appropriately.
