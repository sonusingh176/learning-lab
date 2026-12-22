# 01 - Variables and Data Types

## Key Takeaways
- Python is **dynamically typed**. You do not need to write `let`, `const`, or a data type before a variable name.
- Use `snake_case` for variable names (for example, `user_name`, not `userName`).
- Booleans start with a capital letter: `True` and `False`.
- Python uses `None` instead of `null`.

## Interview Questions & Answers

### 1. What does "dynamically typed" mean in Python?
**Answer:** It means you do not have to declare the data type of a variable when you create it. Python decides the type automatically at runtime based on the value you assign. You can also reassign a variable to a different type later.

### 2. What is the difference between mutable and immutable data types?
**Answer:**
- **Mutable** objects can be changed after creation (for example: `list`, `dict`, `set`).
- **Immutable** objects cannot be changed after creation (for example: `int`, `float`, `str`, `tuple`, `bool`). If you modify a string, Python actually creates a brand-new string in memory.


### 3. What is the difference between `==` and `is`?
**Answer:** `==` checks if two variables have the **same value**. `is` checks if both variables point to the **exact same object in memory**. Use `==` for normal comparisons and `is` when checking for `None` (for example, `if x is None:`).

### 4. What is the difference between `None` and `False`?
**Answer:** `False` is a boolean value used for true/false logic. `None` represents the absence of a value (empty or nothing). Both evaluate to `False` inside an `if` statement, but `None == False` is `False`.

### 5. What is type casting in Python?
**Answer:** Type casting means converting a value from one data type to another using built-in functions like `int()`, `float()`, `str()`, and `bool()`. For example, `int("10")` converts the string `"10"` into the integer `10`.

### 6. How do you swap two variables in Python without a third variable?
**Answer:** Python allows tuple unpacking in one line:
<!-- ```python
a, b = b, a -->


### 7. What are f-strings??
**Answer:** An f-string is a clean way to put variables inside a string by adding f before the quotes and wrapping variables in {}. Example: f"Hello, {name}"