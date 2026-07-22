## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.

## 2024-05-18 - React.memo with collection props (Set/Array)
**Learning:** Default shallow equality in `React.memo` fails when the parent component dynamically recreates collection props like `Set`s or `Array`s on every render. Even if the content is the same, the reference changes, causing O(N) re-renders for large lists. Furthermore, if a prop like `expandedToolCallIds` is only used by one variant of a list item, passing the new reference to ALL variants defeats the memoization for those variants too.
**Action:** When using `React.memo` with dynamically recreated collections, implement a custom equality function. Ensure it handles the collection properly (e.g., checking only the relevant elements or values) and ignores the collection entirely for item variants that do not depend on it. Always iterate over and shallow compare all other remaining props (and functions) using `Object.keys` to future-proof the component.
