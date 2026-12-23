# 1. Creating an empty list
empty_list =list()
print(empty_list)

# 2. Converting a string (splits into individual characters)
text = "Python"
print(list(text))

# 3. Converting a tuple
my_tuple = (10,20,30)
print(list(my_tuple))

# 6. Materializing a range or generator object
numbers = range(1, 5)
print(list(numbers))  # Output: [1, 2, 3, 4]