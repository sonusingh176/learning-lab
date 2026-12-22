# 05 - Operators

## Key Takeaways
- `/` always returns a `float`; `//` performs **floor division** (returns whole number).
- Python uses English words `and`, `or`, `not` instead of `&&`, `||`, `!`.
- `in` and `not in` check if an item exists inside a list, string, or dictionary.

## Interview Questions & Answers

### 1. What is the difference between `/` and `//` in Python?
**Answer:** `/` is regular division and always returns a `float` (for example, `10 / 2` is `5.0`). `//` is floor division and rounds down to the nearest whole number (`10 // 3` is `3`).

### 2. What is short-circuiting with `and` and `or`?
**Answer:** Python stops evaluating a logical expression as soon as the final result is known. In `False and check()`, Python skips calling `check()` because the answer is already `False`.

### 3. What are membership operators?
**Answer:** `in` and `not in` check whether a value exists inside a sequence (like a string, list, tuple, set, or dictionary keys). Example: `"a" in "cat"` returns `True`.

### 4. Does Python support `++` or `--` operators?
**Answer:** No. Instead of `count++`, Python uses `count += 1` or `count -= 1`.