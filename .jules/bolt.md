## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.
## 2024-05-18 - Memoize MeasuredTimelineItem
**Learning:** Found that while `TimelineItem` was memoized to prevent expensive re-renders in the virtualized list, its wrapper component `MeasuredTimelineItem` was not. `MeasuredTimelineItem` also receives `expandedToolCallIds`, which is a Set that updates references every time a tool call is toggled. This caused all timeline items to re-render, effectively defeating the inner memoization.
**Action:** When applying `React.memo` to optimize list items, ensure that any wrapper components (e.g., measuring or contextual wrappers) are also memoized. Also use a custom equality function if some props (like tool expansion states) only affect certain item types.
