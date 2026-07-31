## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.

## 2024-05-15 - React.memo custom equality on MeasuredTimelineItem
**Learning:** When memoizing list item wrapper components (like `MeasuredTimelineItem` wrapping `TimelineItem`), passing a custom equality function is essential if the wrapper consumes collection props (like `expandedToolCallIds`) that change frequently. Otherwise, variants that don't even depend on those props will still re-render, defeating O(N) list optimizations.
**Action:** Always verify that wrapper components around memoized items are also memoized and explicitly ignore collection props for variants that don't use them.
