# 06 - Strings

## Key Takeaways
- Strings in Python are **immutable**—methods like `.upper()` or `.replace()` return a *new* string without changing the original.
- Slicing syntax is `[start:stop:step]`. Use `[::-1]` to reverse a string.
- Use `split()` to turn a string into a list, and `join()` to turn a list into a string.

## Interview Questions & Answers

### 1. How do you reverse a string in Python?
**Answer:** The shortest and most common way is slicing with a negative step: `text[::-1]`.

### 2. What is the difference between `split()` and `join()`?
**Answer:** `split()` breaks a string into a list based on a separator (e.g., `"a,b,c".split(",")` gives `["a", "b", "c"]`). `join()` does the opposite—it combines a list of strings into one string (e.g., `",".join(["a", "b", "c"])` gives `"a,b,c"`).

### 3. Are strings mutable or immutable in Python?
**Answer:** Immutable. Once a string is created, you cannot change individual characters (e.g., `s[0] = "A"` raises a `TypeError`). Every string method returns a new string.

### 4. What is the difference between `find()` and `index()`?
**Answer:** Both search for a substring and return its starting index. If the substring is not found, `find()` safely returns `-1`, while `index()` raises a `ValueError`.