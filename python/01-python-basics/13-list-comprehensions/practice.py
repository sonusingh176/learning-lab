#  - List, Dict, and Set Comprehensions

# Normal for loop vs List comprehension
numbers = [1, 2, 3, 4, 5, 6]

# Normal for loop:
squares=[]
for n in numbers:
    squares.append(n*n)
print("Without comprehension: ",squares)

# 1:Using list comprehension:
squares= [n * n for n in numbers]
print("with comprehension: ",squares)


# 2. List comprehension with filter (if)
even_square= [n * n for n in numbers if n % 2 ==0]
print("Even squares:",even_square)

# 3. List comprehension with if-else (expression goes BEFORE 'for')
# syntax: [result_if_true if condition else result_if_false for item in list]
labels = ["even" if n % 2 == 0 else "odd" for n in numbers ]
print("Labels:", labels)


# 4. Flattening a nested list
matrix = [[1, 2], [3, 4], [5, 6]]
flat = [num for row in matrix for num in row]
print("Flattened:", flat)


# 5. Dictionary comprehension
square_map = {n:n*n for n in range(1,6)}
print("Dict comprehension:", square_map)

# 6. Set comprehension (removes duplicates automatically)
words=["Python", "python", "AI", "ai"]
unique_lower={ w.lower() for w in words}
print("Set comprehension:", unique_lower)


# 7. Generator expression (uses parentheses () - saves memory!)
gen = (n*n for n in range(1000000))
print("First value from generator:", next(gen))