# 15 - Exception Handling

## Key Takeaways
- `try` runs risky code; `except` catches specific errors.
- `else` runs **only if no error** happened.
- `finally` **always runs**, whether an error happened or not.
- Use `raise` to trigger an exception manually.

## Interview Questions & Answers

### 1. What is the difference between `else` and `finally` in a `try` block?
**Answer:** The `else` block runs **only if the `try` block succeeds with zero errors**. The `finally` block **always runs** at the end, regardless of whether an error occurred or a `return` statement ran—making it ideal for closing connections or cleaning up resources.

### 2. Why should you avoid using a bare `except:`?
**Answer:** A bare `except:` catches **everything**, including `KeyboardInterrupt` (Ctrl+C) and `SystemExit`, which makes debugging hard and hides real bugs. Always catch specific exceptions like `except ValueError:` or `except Exception as e:`.

### 3. How do you create a custom exception in Python?
**Answer:** Create a class that inherits from `Exception`:
```python
class CustomError(Exception):
    pass