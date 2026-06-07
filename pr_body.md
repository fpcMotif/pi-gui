💡 **What:** Added a custom equality function `arePropsEqual` to `TimelineItem`'s `React.memo` wrapper.
🎯 **Why:** `ConversationTimeline` passes `expandedToolCallIds` (a Set) to `TimelineItem`. This Set is dynamically recreated during parent renders. Because default `React.memo` uses shallow equality, the reference change in the Set invalidated the memoization for *every* item in the list, causing an expensive O(N) re-render of the entire virtualized list whenever any item changed state or a tool call toggled.
📊 **Impact:** Prevents O(N) re-renders across the timeline. Now, only the specifically modified items will re-render, significantly reducing React render cycle time when typing in the composer or receiving stream updates.
🔬 **Measurement:** Use React DevTools Profiler to record rendering while toggling a tool call or receiving a stream chunk. Before, all visible items re-rendered. After, only the modified item re-renders.

Tested locally: `pnpm lint` and `pnpm --filter desktop typecheck` pass successfully.
