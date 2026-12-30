"""
1. What are Magic Methods(or Dunder Methods)?

ans- Magic methods are special methods in Python that have double underscores (__) at the beginning and end of their names.

You do not call magic methods directly. Python calls them for you, automatically, in certain situations - like when an object is created, printed, or compared to another object.

1) __init__()  - runs automatically when an object is created
2) __str__()   - runs automatically when an object is printed
3) __repr__()
4) __len__()
5) __add__()

"""

class Person:

    def __init__(self,name):
        self.name = name

    def __str__(self):
        return f"Person:{self.name}"

p1 = Person("Sonu")
print(p1)

"""
__str__() must return a string. If it returns anything else, Python raises a TypeError.
"""