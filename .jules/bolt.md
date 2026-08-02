## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.
## 2024-04-27 - React.memo custom equality edge cases
**Learning:** When using a custom equality function for `React.memo` to optimize list items against dynamically recreated collection props (like a Set of expanded IDs), explicitly ignore the collection prop for item variants that do not use it. Falling back to a strict reference comparison for these variants defeats the optimization.
**Action:** Explicitly skip the comparison of the collection (e.g., `if (next.item.kind !== 'tool') return true;`) rather than checking `prev.set === next.set`.
