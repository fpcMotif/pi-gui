## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.
## 2024-04-28 - Wrapper components in lists need memo too
**Learning:** When applying `React.memo` to optimize list items, any wrapper components (e.g., `MeasuredTimelineItem` surrounding `TimelineItem`) must also be memoized. Otherwise, the wrapper will continue to re-render when its props change (such as `expandedToolCallIds`), defeating the underlying optimization. Recreated collection props must be properly ignored in the equality function for irrelevant item variants.
**Action:** Ensure all wrapper components for list items are wrapped in `React.memo`, providing custom equality functions when handling dynamically recreated collections.
