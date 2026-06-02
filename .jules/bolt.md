## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.

## 2024-05-18 - React.memo custom equality with discriminated unions
**Learning:** When using a custom `arePropsEqual` function for `React.memo` that involves checking properties of a discriminated union (like `item: TranscriptMessage`), you must explicitly check the discriminant (e.g. `prevProps.item.kind === 'tool' && nextProps.item.kind === 'tool'`) on both the previous and next props *before* accessing type-specific fields like `.callId`. TypeScript will otherwise report property access errors because it cannot guarantee both objects are of the narrowed type.
**Action:** Always narrow both `prevProps` and `nextProps` simultaneously when writing custom equality functions for React components dealing with union types.
