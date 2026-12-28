# 13 - Modules and Packages

## Key Takeaways
- A **module** is a single `.py` file containing functions, classes, or variables.
- A **package** is a folder containing multiple modules (usually with an `__init__.py` file).
- Use `if __name__ == "__main__":` to protect script code from running when the file is imported elsewhere.

## Interview Questions & Answers

### 1. What is the difference between a module and a package in Python?
**Answer:** A **module** is a single Python file (for example, `utils.py`). A **package** is a directory that groups multiple related modules together (for example, `app/routes/` with `__init__.py` inside).

### 2. What is the purpose of `__init__.py`?
**Answer:** `__init__.py` marks a folder as a Python package and can run initialization code when the package is imported. In Python 3.3+, folders without `__init__.py` can still act as namespace packages, but keeping it is common practice.

### 3. What does `if __name__ == "__main__":` do?
**Answer:** When you run a file directly, Python sets its built-in `__name__` variable to `"__main__"`. When that same file is imported by another file, `__name__` is set to the module's filename. Using this `if` check ensures test/demo code runs only when executed directly.

### 4. What is the difference between `import math` and `from math import sqrt`?
**Answer:** `import math` loads the whole module namespace, so you call `math.sqrt(16)`. `from math import sqrt` imports only the `sqrt` function directly into your current namespace, so you call `sqrt(16)`.

=========================================================
### Modules and Packages (Python vs JavaScript)
<!-- 
Since you already know JavaScript and Node.js, you can understand Python modules and packages by comparing them with import and export in JavaScript.

A module is a single file containing reusable functions, variables, or classes.

JavaScript example:

utils.js

 export function add(a, b) {
    return a + b;
}

index.js
import { add } from "./utils.js";

console.log(add(10, 20));

Python example:

utils.py

def add(a, b):
    return a + b

main.py

from utils import add

print(add(10, 20))



OR

jo dependencis hoti hai usko file me import krte hai
 -->

 ### Important: In Python, you don't need an export keyword to import a function from another module.


===========================================
<!-- 2. Package
A package is a directory that groups related Python modules together.

For example, imagine you're building your notes app.

notes-app
 notes
    __init__.py
    create_note.py
    delete_note.py
    update_note.py
  main.py



  Here:
- notes → Package
- create_note.py → Module
- delete_note.py → Module
- update_note.py → Module
 -->
