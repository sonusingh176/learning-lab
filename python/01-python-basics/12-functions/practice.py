# Functions in Python

def greet():
    print("hello function")
greet()

def greet2(name):
    print(f"Hello,{name}!")
greet2("sonu")

def add(a,b):
    return a + b
result =add(3,5)
print("sum:",result)

# 1. Basic function with type hints & default argument
def greet_dev(name:str,role:str = "Developer")->str:
    """Ruturn a formatted greeting string."""
    return f"Hello {name}, Role: {role}"

print(greet_dev("sonu"))
print(greet_dev("sonu","AI Engineer"))


# 2. Returning multiple values (returns a tuple)
def get_min_max(numbers:list[int])->tuple[int,int]:
    return min(numbers), max(numbers)

lowest , highest= get_min_max([5,1,9,3])
print(f"Min:{lowest}, Max:{highest}")