# 14 - File Handling

## Key Takeaways
- Always open files using the **`with`** statement (context manager) so Python automatically closes the file, even if an error occurs.
- Common modes: `'r'` (read), `'w'` (write/overwrite), `'a'` (append), `'rb'`/`'wb'` (binary files like images/PDFs).

## Interview Questions & Answers

### 1. Why should you use the `with` statement when opening files?
**Answer:** The `with` statement is a context manager. It automatically closes the file as soon as the code block finishes—even if an exception happens—preventing memory leaks and locked files.

### 2. What is the difference between `'w'` and `'a'` file modes?
**Answer:** `'w'` (write) creates a new file or **erases everything** in an existing file before writing. `'a'` (append) keeps the existing content and adds new data to the **end** of the file.

### 3. What is the difference between `read()`, `readline()`, and `readlines()`?
**Answer:**
- `read()` reads the **entire file** as one single string.
- `readline()` reads **one line** at a time.
- `readlines()` reads all lines and returns them as a **list of strings**.

### 4. How do you read a very large file without running out of memory?
**Answer:** Loop directly over the file object (`for line in file:`). Python reads only one line into memory at a time instead of loading the entire file at once.