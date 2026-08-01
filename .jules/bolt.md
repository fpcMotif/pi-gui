## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.

## 2024-04-27 - Custom equality function for React.memo
**Learning:** The previous implementation of React.memo on TimelineItem didn't properly optimize `expandedToolCallIds`, which is a Set recreated on every render. Because the Set reference changed, a strict equality fallback in React.memo continued to trigger O(N) re-renders for every item in the virtualized list on every keystroke or stream update. Furthermore, the `MeasuredTimelineItem` wasn't memoized at all.
**Action:** Always include a custom equality function for `React.memo` when dealing with dynamically recreated collection props. Additionally, always make sure that wrapper components like `MeasuredTimelineItem` are also memoized to actually reap the benefits of memoization.
