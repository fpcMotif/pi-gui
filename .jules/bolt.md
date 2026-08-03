## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.

## 2026-08-03 - React.memo on wrapper for TimelineItem
**Learning:** Applying `React.memo` to a child list item component is insufficient if its wrapper component (e.g. `MeasuredTimelineItem`) is not also memoized. The unmemoized wrapper will continue to re-render, defeating the optimization for the underlying list item, especially when dynamic collections are involved.
**Action:** When applying `React.memo` to optimize list items, ensure that any enclosing wrapper components are also memoized, and implement a custom equality function if needed to correctly handle dynamically recreated collection props (like `expandedToolCallIds`) for irrelevant item variants.
