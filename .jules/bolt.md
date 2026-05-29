## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.

## 2024-05-30 - Custom Equality Function for Discriminated Unions in React.memo
**Learning:** When using `React.memo` with a custom equality function for components that take a discriminated union as a prop (like `TranscriptMessage`), explicitly narrowing both `prevProps.item` and `nextProps.item` (e.g., checking `item.kind === 'tool'`) is required. Default shallow equality for sets or arrays recreated on each render causes unnecessary O(N) re-renders, and custom equality functions must satisfy TypeScript's type narrowing rules to avoid property access errors.
**Action:** When implementing `arePropsEqual` for discriminated unions, always use `&&` to check the discriminator on both `prevProps` and `nextProps` before accessing properties specific to that union branch.
