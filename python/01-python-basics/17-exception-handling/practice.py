#  Exception Handling
"""
Exception handling means handling errors in a 
program so that the program doesn't crash unexpectedly.

"""

# 1. Without exception handling

"""
num1=10
num2=0

result = num1 / num2

print("Result",result) #ZeroDivisionError: division by zero

#Python stops execution when this error occurs. So, "Program completed!" never executes.

print("Program completed")


"""

# 2. Using try and except

num1=10
num2=0

try:
    result = num1 / num2
    print("Result:",result)
except ZeroDivisionError:
    print("You cannot divide a number by zero!")


print("Program completed!")

"""
3. Understand the keywords
Keyword 	Meaning
try	    -    Code that might cause an error
except	-   Handles the error
else	-   Executes if no exception occurs
finally	-   Executes whether an exception occurs or not

"""
print("-------2nd Exampele------------")
# 4. Example using all four

num3=10
num4=2

try:
    result = num3 / num4

except ZeroDivisionError:
    print("Cannot divide by zero!")
else:
    print("Result:", result)
finally:
    print("Division operation completed!")