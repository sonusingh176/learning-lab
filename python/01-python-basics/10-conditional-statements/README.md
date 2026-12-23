# 08 - Conditional Statements

## Key Takeaways
- Python uses `if`, `elif` (not `else if`), and `else`.
- Use `not items` instead of `len(items) == 0` to check for empty lists/strings.
- Python 3.10+ supports `match / case` as a clean alternative to `switch`.

## Interview Questions & Answers

### 1. What is the difference between `if-elif-else` and multiple `if` statements?
**Answer:** In an `if-elif-else` chain, Python stops checking once the **first True condition** is found. With multiple separate `if` statements, Python checks **every single condition** even if an earlier one was already True.

### 2. Does Python have a `switch` statement?
**Answer:** Traditional Python did not have `switch`, so developers used `if-elif-else` or dictionaries. Since **Python 3.10**, Python includes structural pattern matching with `match / case`, which works like a more powerful `switch`.

### 3. How does the ternary operator work in Python?
**Answer:** It is a one-line conditional expression with the syntax: `value_if_true if condition else value_if_false`. Example: `msg = "Even" if n % 2 == 0 else "Odd"`.

### 4. What is the difference between `is None` and `not x`?
**Answer:** `if x is None:` checks **only** for `None`. `if not x:` is True for `None`, `0`, `""`, `[]`, `{}`, and `False`. Use `is None` when `0` or `""` are valid values.