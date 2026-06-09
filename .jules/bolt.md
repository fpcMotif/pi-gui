## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.

## 2024-05-18 - React.memo custom equality function with function props
**Learning:** When adding a custom `arePropsEqual` function to `React.memo` for performance, it's easy to accidentally ignore function props (like callbacks `onToggleToolCall`), which can lead to stale closures.
**Action:** When implementing a custom `arePropsEqual` function, explicitly shallow compare function props (e.g., `prevProps.onToggleToolCall !== nextProps.onToggleToolCall`) in addition to any specific complex prop comparison optimizations.
