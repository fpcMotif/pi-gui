## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.

## 2024-05-18 - Memoizing wrappers of memoized components
**Learning:** Found a missing React.memo on MeasuredTimelineItem. Even though the inner TimelineItem was memoized, its wrapper MeasuredTimelineItem was not. Because a recreated Set (expandedToolCallIds) was passed down through the wrapper, the wrapper itself re-rendered, completely defeating the underlying optimization and causing O(N) list renders. Also learned that when using custom equality functions with dynamically recreated Set props for list items, you must explicitly skip the check for items that don't depend on the prop, otherwise strict reference equality will still cause unnecessary re-renders.
**Action:** When applying React.memo to list items to optimize against dynamically recreated collections, ensure all wrapper components are also memoized and explicitly ignore the collection in the equality function for irrelevant item variants.
