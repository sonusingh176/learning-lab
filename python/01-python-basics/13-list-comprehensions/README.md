# 12 - List Comprehensions

## Key Takeaways
- Syntax (filter): `[expression for item in iterable if condition]`
- Syntax (if-else): `[true_val if condition else false_val for item in iterable]`
- You can also write **dict comprehensions** (`{k: v for ...}`) and **set comprehensions** (`{x for ...}`).

## Interview Questions & Answers

### 1. What is a list comprehension, and why is it used?
**Answer:** A list comprehension is a concise, one-line syntax to create a new list from an existing iterable. It is shorter, more readable ("Pythonic"), and often slightly faster than writing a `for` loop with `.append()`.

### 2. What is the difference between a list comprehension and a generator expression?
**Answer:** A list comprehension uses `[]` and builds the **entire list in memory** immediately. A generator expression uses `()` and creates values **one at a time on demand**, which saves a lot of memory for large datasets.

### 3. Where do you put `if` vs `if-else` in a list comprehension?
**Answer:**
- **Filtering only (`if`)** goes at the **end**: `[x for x in nums if x > 0]`.
- **Both `if` and `else`** go at the **beginning**: `["pos" if x > 0 else "neg" for x in nums]`.

### 4. When should you NOT use a list comprehension?
**Answer:** Avoid it when the logic is too complex or has deeply nested loops—it becomes hard to read and debug. In those cases, a normal `for` loop is cleaner.

=================================================================

### 5. What is a list comprehension, and why is it used? in Hindi
<!-- 


Python mein Comprehensions ka use existing iterable (list, tuple, range etc.) se new collection create karne ke liye hota hai, woh bhi short aur readable syntax mein.

Simple words mein: Jo kaam hum for loop se multiple lines mein karte hain, wahi comprehension se ek line mein kar sakte hain. 

Comprehensions ke types:
1. List comprehension :Square brackets [ ]
2. Dictionary comprehension :Curly brace ()
3. Set comprehension
4. Generator expression :Parentheses ( )
-->
