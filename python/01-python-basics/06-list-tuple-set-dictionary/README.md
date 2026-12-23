# 07 - List, Tuple, Set, and Dictionary

## Key Takeaways
| Collection  | Ordered? | Mutable? | Duplicates? | Syntax |
| :--- | :--- |     :--- | :---     | :--- |
| **List**    | Yes      | Yes      | Yes  | `[1, 2, 3]` |
| **Tuple**   | Yes      | No       | Yes  | `(1, 2, 3)` |
| **Set**     | No       | Yes      | No   | `{1, 2, 3}` |
| **Dictionary** | Yes (3.7+) | Yes | Keys: No | `{"a": 1}` |

## Interview Questions & Answers

### 1. What is the difference between a list and a tuple?
**Answer:** A **list** is mutable (you can add, remove, or change items) and uses square brackets `[]`. A **tuple** is immutable (cannot be changed after creation) and uses parentheses `()`. Tuples are slightly faster and use less memory, so use them for fixed data like coordinates or database records.

### 2. How do you remove duplicates from a list quickly?
**Answer:** Convert the list to a `set` and back to a `list`: `list(set(my_list))`. If you need to keep the original order, use `list(dict.fromkeys(my_list))`.

### 3. What is the difference between `dict["key"]` and `dict.get("key")`?
**Answer:** If the key does not exist, `dict["key"]` crashes with a `KeyError`. `dict.get("key")` safely returns `None` (or a default value you pass, like `dict.get("key", "default")`).

### 4. What is the difference between `remove()` and `discard()` on a set?
**Answer:** Both remove an item from a set. If the item is not found, `remove()` raises a `KeyError`, while `discard()` does nothing and raises no error.

### 5. What can be used as a dictionary key in Python?
**Answer:** Only **immutable (hashable)** types can be dictionary keys—such as `str`, `int`, `float`, and `tuple` (if it contains only immutable items). You cannot use a `list` or `dict` as a key.


### difference() returns elements that are present in set1 but not present in set2 or set3.

Step-by-step:
- set1 = 5
- Remove 2, 3 (from set2)
- Remove 4, 5 (from set3)
Output:{1}

===========================================

In Python, the built-in list() function is a constructor that creates a new list object. It either returns an empty list or converts an existing iterable (like a string, tuple, set, or dictionary) into a list
Ex:
list([iterable])