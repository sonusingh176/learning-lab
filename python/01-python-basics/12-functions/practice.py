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

# numbers: list[int] ko type hint kehte hain.
# - numbers → Parameter ka naam.
# - : → Parameter ka expected type batane ke liye.
# - list → Data ek list hona chahiye.
# - [int] → List ke andar integer values honi chahiye.


# 3. *args (extra positional arguments as a tupl
# *args ka use tab hota hai jab function mein kitni values aayengi, ye pehle se pata nahi hota.
def add_all(*numbers:int)->int:
    return sum(numbers) #sum() ek built-in function hai. Ye list ya tuple ki numeric values ko add karta hai.

print("Sum:",add_all(10,20,30,40))


# 4. **kwargs (extra keyword arguments as a dictionary)
# **kwargs ka use tab hota hai jab hum function mein multiple key-value pairs pass karna chahte hain, aur pehle se nahi pata ki kitne arguments aayenge.

# Python un sabhi arguments ko ek dictionary mein collect karta hai.

def print_profile(**details):
    for key,value in details.items():
        print(f"{key}:{value}")

print("Profile")

print_profile(name="sonu",city="indore",stack="Python + Next.js")

# 5. Combining regular params, *args, and **kwargs
# - name,email → Normal parameter, ek value receive karega.
# - *args → Extra positional arguments ko tuple mein collect karega.
# - **kwargs → Extra keyword arguments ko dictionary mein collect karega.
def register_user(name,email,*skills,**details):
    print("Name",name)
    print("Email",email)
    print("Skills",skills)
    print("Other Details",details)

print("Profile Info:")
register_user(
    "Sonu",
    "sonu@gmail.com",
    "Python",
    "React",
    "Node.js",
    city="Indore",
    role="Developer"
)


# Nested function

def process_order():
    def calculate_tax(price):
        return price * 0.5

    return calculate_tax(1000)

print(process_order())