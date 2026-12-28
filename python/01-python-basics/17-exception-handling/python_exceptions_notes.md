# Important Built-in Exceptions in Python

Python provides built-in exceptions to help you handle errors without
letting your program stop unexpectedly.

## 1. Commonly Used Exceptions

  -----------------------------------------------------------------------
  Exception                           When it occurs
  ----------------------------------- -----------------------------------
  `ValueError`                        A value has the wrong format or is
                                      unsuitable for an operation.

  `TypeError`                         When an operation is performed on an incompatible data type.

  `ZeroDivisionError`                 A number is divided by zero.

  `NameError`                         A variable name has not been
                                      defined.

  `IndexError`                        A list or tuple index does not
                                      exist.

  `KeyError`                          A dictionary key does not exist.

  `AttributeError`                    An object does not have the
                                      requested attribute or method.

  `FileNotFoundError`                 The requested file does not exist.

  `ModuleNotFoundError`               Python cannot find the module being
                                      imported.

  `ImportError`                       An import cannot be completed.

  `PermissionError`                   The operation is not allowed
                                      because of insufficient
                                      permissions.

  `OverflowError`                     A numeric operation produces a
                                      result too large for the available
                                      representation.

  `RecursionError`                    The maximum recursion depth is
                                      exceeded.

  `StopIteration`                     An iterator has no more items.

  `AssertionError`                    An `assert` statement evaluates to
                                      `False`.
  -----------------------------------------------------------------------

## 2. Examples

### ValueError

Use it when a value cannot be converted or used in the expected way.

``` python
try:
    age = int("hello")
except ValueError:
    print("Please enter a valid number.")
```

### TypeError

Use it when an operation receives an incompatible type.

``` python
try:
    result = "Hello" + 10
except TypeError:
    print("Cannot add a string and an integer.")
```

### ZeroDivisionError

Use it when a division might have zero as its denominator.

``` python
try:
    result = 10 / 0
except ZeroDivisionError:
    print("Cannot divide by zero.")
```

### NameError

Use it when code may refer to a name that has not been defined.

``` python
try:
    print(username)
except NameError:
    print("Variable is not defined.")
```

### IndexError

Use it when accessing a list or tuple by an index that might be out of
range.

``` python
languages = ["Python", "JavaScript"]

try:
    print(languages[5])
except IndexError:
    print("List index does not exist.")
```

### KeyError

Use it when accessing a dictionary key that might be missing.

``` python
user = {
    "name": "Sonu",
    "age": 25
}

try:
    print(user["email"])
except KeyError:
    print("Email key not found.")
```

### AttributeError

Use it when accessing an attribute or method that an object may not
have.

``` python
try:
    name = "Sonu"
    name.push(" Singh")
except AttributeError:
    print("This method does not exist for strings.")
```

### FileNotFoundError

Use it when opening a file that might not exist.

``` python
try:
    with open("users.txt", "r", encoding="utf-8") as file:
        print(file.read())
except FileNotFoundError:
    print("File not found.")
```

### ModuleNotFoundError

Use it when an imported module cannot be found.

``` python
try:
    import my_unknown_module
except ModuleNotFoundError:
    print("Module not found.")
```

### PermissionError

Use it when a file or resource operation might be blocked by
permissions.

``` python
try:
    with open("/protected-folder/data.txt", "w", encoding="utf-8") as file:
        file.write("Hello")
except PermissionError:
    print("You don't have permission.")
```

This exception occurs only if the operating system actually denies the
operation.

## 3. Handling Multiple Exceptions

You can use multiple `except` blocks with one `try` block.

``` python
try:
    num1 = int(input("Enter first number: "))
    num2 = int(input("Enter second number: "))

    result = num1 / num2
    print("Result:", result)

except ValueError:
    print("Please enter valid numbers.")

except ZeroDivisionError:
    print("Cannot divide by zero.")

except Exception as error:
    print("Something went wrong:", error)

finally:
    print("Program completed!")
```

-   `try`: Contains code that might raise an exception.
-   `except`: Handles a matching exception.
-   `except Exception as error`: Catches other ordinary exceptions not
    handled above.
-   `finally`: Runs whether an exception occurs or not.

**Good practice:** Catch specific exceptions first. Use a broad
`except Exception` only when a general fallback is genuinely useful.

## 4. Learning Priority

### Priority 1 --- Must know

-   `ValueError`
-   `TypeError`
-   `ZeroDivisionError`
-   `IndexError`
-   `KeyError`
-   `FileNotFoundError`

### Priority 2 --- Learn next

-   `NameError`
-   `AttributeError`
-   `ModuleNotFoundError`
-   `ImportError`
-   `PermissionError`

### Priority 3 --- Advanced understanding

-   `OverflowError`
-   `RecursionError`
-   `StopIteration`
-   `AssertionError`

## 5. Raising an Exception

You can raise an exception yourself using `raise`.

``` python
def check_age(age):
    if age < 0:
        raise ValueError("Age cannot be negative.")

    if age < 18:
        print("Not eligible to vote.")
    else:
        print("Eligible to vote.")


try:
    check_age(-5)
except ValueError as error:
    print("Error:", error)
```

Output:

``` text
Error: Age cannot be negative.
```

Python also lets you define custom exception classes when your
application needs its own specific error types.

## Quick Reminder

-   `try` --- run code that might cause an exception.
-   `except` --- handle the exception.
-   `else` --- run when no exception occurred in the `try` block.
-   `finally` --- run whether an exception occurred or not.
-   `raise` --- raise an exception manually.

**Recommendation:** Practice the Priority 1 exceptions with small
programs before moving on to custom exception classes.
