## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.

## 2024-05-27 - React.memo on components with Set props
**Learning:** React.memo's default shallow equality fails when components receive recreated collection props like Sets or Arrays (e.g., `expandedToolCallIds` Set in `TimelineItem`). This causes unnecessary O(N) re-renders on parent updates.
**Action:** Always provide a custom equality function (`arePropsEqual`) for `React.memo` when a component relies on dynamic collections or references that get recreated frequently. For discriminated unions like `TranscriptMessage`, ensure explicit type narrowing for both `prevProps` and `nextProps` before checking properties.
