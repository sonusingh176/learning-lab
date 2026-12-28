"""
1. What is a Custom Exception?
Python already provides built-in exceptions like ValueError, TypeError, and ZeroDivisionError.

But sometimes, your application needs its own specific error. In that case, you can create a Custom Exception.

"""

# 2. Custom Exception

# Step 1: Create a custom exception class
class InvalidAgeError(Exception):
    """Raised when age is negative or invalid."""
    pass


# Step 2: Create a function
def set_age(age: int):
    if age < 0:
        raise InvalidAgeError("Age cannot be negative.")
    print(f"Age set to {age}")
# Step 3: Handle the custom exception
try:
    set_age(-5)
except InvalidAgeError as e:
    print("Caught custom error:", e)