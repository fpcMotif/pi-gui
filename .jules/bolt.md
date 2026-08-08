## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.

## 2024-05-18 - React.memo on Wrapper Components
**Learning:** Adding React.memo to an inner component (like TimelineItem) is defeated if its wrapper component (like MeasuredTimelineItem) is not also memoized. The wrapper will re-render, forcing the inner component to evaluate its own memoization, which can cause O(N) renders if props like dynamically recreated Sets (e.g. expandedToolCallIds) change reference.
**Action:** Always ensure that wrapper components within virtualized lists are memoized alongside their inner components, and use custom equality functions to ignore irrelevant recreated collections.
