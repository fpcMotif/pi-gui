## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.

## 2024-06-25 - React.memo custom equality with Sets
**Learning:** Found a performance bottleneck where `TimelineItem` was wrapped in `React.memo`, but it received a `Set` prop (`expandedToolCallIds`) that was recreated on every toggle. `React.memo`'s default shallow equality always fails when new references like Sets are passed, causing O(N) re-renders of the entire virtualized list.
**Action:** When wrapping components in `React.memo` that receive dynamically recreated collections (Sets, Arrays) as props, ALWAYS implement a custom equality function (`arePropsEqual`) to deeply compare the specific derived state needed by the component instead of relying on reference checks.
