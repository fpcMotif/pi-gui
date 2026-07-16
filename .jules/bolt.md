## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.
## 2024-07-16 - Custom arePropsEqual for TimelineItem
**Learning:** Even if a component is wrapped in `React.memo`, if it receives a dynamically recreated prop (like a `Set` representing expanded tool call IDs), it will still trigger O(N) re-renders across the entire virtualized list when that set changes. Default shallow equality fails when references change.
**Action:** Always provide a custom `arePropsEqual` function for list items when they depend on dynamically recreated collection props. Additionally, iterate over remaining keys using `Object.keys` to future-proof against new props bypassing the memoization.
