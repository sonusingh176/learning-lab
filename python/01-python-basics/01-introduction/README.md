# 02 - Python Syntax and Comments

## Key Takeaways
- Python uses **indentation (4 spaces)** instead of curly braces `{}`.
- No semicolons `;` are needed at the end of lines.
- Use `#` for single-line comments and `"""..."""` for docstrings.
- Follow **PEP 8** naming rules: `snake_case` for variables/functions and `UPPER_CASE` for constants.

## Interview Questions & Answers

### 1. What is PEP 8?
**Answer:** PEP 8 is Python's official style guide. It gives standard rules for writing clean, readable Python code—such as using 4 spaces for indentation, keeping lines short, and using `snake_case` for variable and function names.

### 2. Why does Python use indentation instead of curly braces?
**Answer:** Python forces consistent indentation so that every developer's code looks clean and readable. If indentation is wrong or mixed, Python raises an `IndentationError`.

### 3. What is the difference between a comment and a docstring?
**Answer:** A **comment** (`#`) is completely ignored by Python and is used for short notes to developers. A **docstring** (`"""..."""`) placed at the top of a module, class, or function is stored in memory and can be accessed using `__doc__` or `help()` to document what the code does.

### 4. Is Python case-sensitive?
**Answer:** Yes. `name`, `Name`, and `NAME` are treated as three different variables in Python.