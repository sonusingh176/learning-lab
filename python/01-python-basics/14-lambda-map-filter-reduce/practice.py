# - Lambda, Map, Filter, and Reduce
from functools import reduce


# 1. lambda: small anonymous one-line function

#  Lambda function (like arrow function)
# Python mein lambda ek small anonymous function banane ke liye use hota hai.

# Python lambda mein sirf ek expression likh sakte ho.
#  Multiple statements ke liye normal def use karo.

# JavaScript:
# const add = (a, b) => a + b;

# Python:
# Example 1: Lambda with multiple arguments
add= lambda a,b:a+b
print("Lambda add:",add(5,7))

# Example 2: Lambda with one argument
multiply= lambda a:a*2
print("multiply:",multiply(5))

# Example 3: Lambda to calculate cube
cube= lambda x:x ** 3
print("Cube:",cube(3))

# Example 4: Lambda without arguments
greet = lambda: "Hello, Welcome to Python!"
print(greet())

# Example 5: Lambda with more than two arguments
# Calculate total price after adding tax and subtracting discount.

calculate_total = lambda price, quantity, tax, discount: (price * quantity) + tax - discount
print(calculate_total(100, 3, 30, 20))

# Example 6: Lambda with if-else condition
# Check whether a number is even or odd.
check = lambda num: "Even" if num % 2 == 0 else "Odd"
print(check(10))

# Example 7: Lambda to find the maximum of two numbers
# If a is greater than b, return a; otherwise, return b.
maximum = lambda a, b: a if a > b else b
print(maximum(15,30))


# 2. MAP(): Transform every item in a sequence.
# map() applies a function to every item in the given list.

numbers =[1,2,3,4,5]

# Without map(): Using a normal for loop to calculate squares.
result = []

for num in numbers:
    result.append(num * num)

print(result)

# With map() and lambda:
# lambda calculates the square of each number.
# map() applies this lambda function to every item.
# list() converts the map result into a list.

squared = list(map(lambda n: n * n, numbers))
print("Squared:", squared)

# 3. FILTER(): Keep items matching a condition.
# filter() checks every item and keeps only those that return True.
evens= list(filter(lambda n:n % 2 == 0, numbers))
print("Evens",evens)



# 4. reduce(): combine all items into one single value
# reduce() processes items one by one and keeps updating the result.

total = reduce(lambda acc, n: acc+n,numbers)
print("Total (reduce):", total)

# acc = accumulator (stores the previous result).
# n = current number from the list.
# acc + n = adds the current number to the previous result.
# Finally, reduce() returns one single value.

#5. sorted() – Sort items using Lambda

numbers4 = [5, 2, 8, 1, 3]

shorted_result = sorted(numbers4)

print(shorted_result)

#Descending order
shorted_desc=sorted(numbers4,reverse=True)
print(shorted_desc)


# Sorting with Lambda

users = [
    {"name": "Amit", "age": 25},
    {"name": "Rahul", "age": 20},
    {"name": "Soni", "age": 30}
]

sorted_user= sorted(users,key=lambda user:user["age"])
print(sorted_user)

# - sorted() → Sorts the users.
# - key= → Tells Python which value to use for sorting.
# - lambda user: → Takes one user dictionary at a time.
# - user["age"] → Uses the age value for sorting.


# : Sort products by price
#List of Dictionaries (like array of object in JS)
products =[
    {"name":"Laptop","price":50000},
    {"name":"Mouse","price":500},
    {"name":"Keyboard","price":1500}
]

sorted_accessory= sorted(products,key=lambda p:p["price"],reverse=True)

print(sorted_accessory)
