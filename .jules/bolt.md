## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.

## 2024-07-29 - List item memoization against collection props
**Learning:** Found an issue where the React.memo optimization added to `TimelineItem` was ineffective in `conversation-timeline.tsx` because its wrapper component `MeasuredTimelineItem` wasn't memoized. Additionally, since the `expandedToolCallIds` prop (a Set) is recreated when any tool call expands, passing it to `MeasuredTimelineItem` caused re-renders for every single list item.
**Action:** When using a custom equality function in React.memo to optimize list items against dynamically recreated collection props (like a Set of expanded IDs), explicitly check if the collection changed specifically for the current item and ignore the prop entirely for item types that don't need it. Always ensure wrapper components are also memoized so the optimization isn't defeated.
