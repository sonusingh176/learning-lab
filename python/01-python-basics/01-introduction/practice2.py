#  - Python Syntax and Comments

# This is a single-line comment. Python ignores it when running code.

"""
This is a multi-line string (often called a docstring).
When placed right inside a function or file, it acts as documentation.
"""

# 1. Indentation defines code blocks (usually 4 spaces)
is_active=True
if is_active:
    print("Inside the if block")
    print("Still inside the if block")
print("Outside the if block")

# 2. Multiple statements on one line (avoid in real code, just good to know)
x = 1; y = 2; print("Sum:", x + y)

# 3. Line continuation using backslash (\) or parentheses ()
total = (
    10
    + 20
    + 30
)
print("Total:",total)

# 4. Naming conventions (PEP 8)    print(f"Hello, {name}!")
user_name="sonu"  # snake_case for variables and functions
MAX_RETRIES = 3           # UPPER_CASE for constants

def greet_user(name):
    """Prints a simple greeting message."""  # Docstring
    print(f"Hello, {name}!")

greet_user(user_name)
print("Docstring:", greet_user.__doc__)