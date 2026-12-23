# 09 - Loops

## Key Takeaways
- `range(start, stop)` includes `start` and **excludes** `stop`.
- Use `enumerate()` when you need both index and value.
- Use `zip()` to loop over two or more lists side by side.

## Interview Questions & Answers

### range(start, stop, step) is built in method for generating  interger in given range.

### 1. What is the difference between `break`, `continue`, and `pass`?
**Answer:** `break` exits the loop completely. `continue` skips the current iteration and jumps to the next one. `pass` does nothing and is used as an empty placeholder so Python does not throw a syntax error.

### 2. What is a `for-else` loop in Python?
**Answer:** The `else` block after a `for` (or `while`) loop runs **only if the loop finishes normally without hitting a `break`**. It is useful for search tasks to handle the "not found" case cleanly.

### 3. When should you use `enumerate()` instead of `range(len(list))`?
**Answer:** Always prefer `enumerate(my_list)` when you need both the index and the item. It is cleaner, easier to read, and avoids manually indexing `my_list[i]`.

### 4. What does `zip()` do?
**Answer:** `zip()` pairs elements from multiple lists together position by position. If one list is shorter, `zip()` stops when the shortest list runs out.