# Stage 1 - Notification System Design

## Approach

We prioritize notifications based on:
1. Type weight
   - Placement = 3
   - Result = 2
   - Event = 1

2. Recency (latest first)

## Algorithm

- Fetch notifications from API
- Sort using:
  - weight descending
  - timestamp descending
- Select top 10

## Handling New Notifications

To efficiently maintain top 10:
- Use a Min Heap of size 10
- Insert new notifications
- Remove lowest priority when size exceeds 10

Time Complexity: O(log n)