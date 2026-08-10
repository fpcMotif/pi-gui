## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.

## 2024-08-10 - Custom equality function for React.memo with collection props
**Learning:** When using a custom equality function in React.memo to optimize list items against dynamically recreated collection props (like a Set of expanded IDs), explicitly ignore the collection prop for item variants that do not use it. Falling back to a shallow reference comparison for these variants will defeat the optimization and still trigger O(N) re-renders. Also, always ensure that any wrapper components (e.g., MeasuredTimelineItem surrounding TimelineItem) are also memoized, otherwise the wrapper will continue to re-render when its props change, defeating the underlying optimization.
**Action:** Write custom React.memo equality functions that skip comparison of irrelevant dynamically recreated collections. Ensure wrappers of memoized components are also memoized.
