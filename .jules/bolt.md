## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.
## 2024-05-15 - React.memo custom equality for collection props
**Learning:** When using a custom equality function in React.memo to optimize list items against dynamically recreated collection props (like a Set of expanded IDs), explicitly ignore the collection prop for item variants that do not use it. Falling back to a shallow reference comparison for these variants will defeat the optimization and still trigger O(N) re-renders. Always ensure wrapper components are also memoized with the same equality logic.
**Action:** When adding or optimizing items in large lists with recreated collection props, verify that individual item components and their wrappers have explicit equality checks that ignore the collection when irrelevant.
