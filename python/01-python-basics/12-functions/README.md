# 10 - Functions

## Key Takeaways
- Define functions using `def`. Use `return` to send back a value (otherwise it returns `None`).
- `*args` collects extra positional arguments into a **tuple**.
- `**kwargs` collects extra keyword arguments into a **dictionary**.

## Interview Questions & Answers

### 1. What is the difference between `*args` and `**kwargs`?
**Answer:** `*args` lets a function accept any number of positional arguments (stored as a tuple). `**kwargs` lets a function accept any number of named/keyword arguments (stored as a dictionary).

### 2. Why should you avoid using a mutable default argument like `def add(item, items=[])`?
**Answer:** Default argument values are created **only once** when the function is defined, not every time it is called. So the same list is shared across calls, causing unexpected bugs. Always use `items=None` and create `items = []` inside the function.

### 3. What is the difference between a parameter and an argument?
**Answer:** A **parameter** is the variable name in the function definition (`def greet(name):`). An **argument** is the actual value you pass when calling the function (`greet("Soni")`).

### 4. What does a Python function return if there is no `return` statement?
**Answer:** It automatically returns `None`.