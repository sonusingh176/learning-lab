# 11 - Lambda, Map, Filter, and Reduce

## Key Takeaways
- `lambda arguments: expression` creates a short, unnamed one-line function.
- `map()` transforms items, `filter()` selects items, and `reduce()` combines all items into one value.
- Remember to wrap `map()` and `filter()` in `list()` to see the results (they return lazy iterators).

## Interview Questions & Answers

### 1. What is a `lambda` function in Python?
**Answer:** A `lambda` function is a small, anonymous (unnamed) function written in a single line. It can take any number of arguments, but it can contain only **one expression**. It is commonly used with `sorted()`, `map()`, and `filter()`.

### 2. What is the difference between `map()` and `filter()`?
**Answer:** `map()` applies a function to **every item** and returns the transformed items (same length). `filter()` keeps **only the items** for which the function returns `True` (usually shorter).

### 3. Where does `reduce()` live in Python 3?
**Answer:** `reduce()` is not a built-in global function in Python 3. You must import it from `functools`: `from functools import reduce`.

### 4. In Python, is `map`/`filter` preferred over list comprehensions?
**Answer:** Usually **no**. Most Python developers prefer list comprehensions (like `[n * 2 for n in nums if n > 0]`) because they are easier to read than `map()` + `filter()` with `lambda`.

### 4. sorted() is built-in function in python used with different iterables.

<!-- 
sorted() function 3 parameters accept karta hai:

sorted(iterable, key=None, reverse=False) 

1. iterable -Jis data ko sort karna hai, jaise list, tuple, string.
2. key -Kis value ke basis par sorting karni hai.
3. reverse -- False → Ascending order (default). True → Descending order.
-->