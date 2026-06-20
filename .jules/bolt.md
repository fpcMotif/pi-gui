## 2024-04-27 - React.memo on TimelineItem
**Learning:** Found a missing React.memo on the TimelineItem component. This component is part of a large virtualized list in the conversation timeline. Re-rendering large lists is an expensive operation and avoiding unnecessary renders is critical for frontend performance.
**Action:** When adding or optimizing items in large lists, verify that individual item components are memoized.
## 2024-05-18 - React.memo with collection props (Set)
**Learning:** Default shallow comparison in React.memo fails when parents pass dynamically recreated collection props (like Set). The `expandedToolCallIds` Set in `conversation-timeline.tsx` was causing unnecessary O(N) re-renders for every timeline item even though the item itself didn't change.
**Action:** When using React.memo for components with dynamically recreated collection props, provide a custom equality function. Ensure you iterate over and shallow compare all other remaining props (e.g., using Object.keys) to future-proof against unexpected re-render failures when new props are added. Also explicit narrowing is needed when using discriminated union types (like `item.kind === 'tool'`).
