Let's understand this with a simple example.

Previously, Python required an __init__.py file to recognize a folder as a regular package.

Since Python 3.3, Python also supports namespace packages, which can work without an __init__.py file.
1. Regular package (with __init__.py)
my_project/
│
├── calculator/
│   ├── __init__.py
│   ├── addition.py
│   └── subtraction.py
│
└── main.py


You can import modules like this:
from calculator import addition

print(addition.add(10, 5))


2. Namespace package (without __init__.py)
Simply remove __init__.py.
my_project/
│
├── calculator/
│   ├── addition.py
│   └── subtraction.py
│
└── main.py


Your main.py can still contain:
from calculator import addition

print(addition.add(10, 5))


Output:
15


It works even though __init__.py doesn't exist!
3. What's the actual difference?
Regular package	Namespace package
Has __init__.py	No __init__.py
Can initialize the package	No package __init__.py to execute
Can expose functions directly	No __init__.py for that purpose
Can contain multiple modules	Can contain multiple modules
Remember this
For your learning and normal projects, you can use this simple rule:
- Use __init__.py when creating regular Python packages.
- You don't need to worry about namespace packages right now.
My recommendation: Continue using __init__.py in your projects. Namespace packages are a more advanced topic, mainly useful when multiple directories or distributions contribute to the same package.