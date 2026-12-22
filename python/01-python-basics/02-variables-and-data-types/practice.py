# Day 1 - Variables and Data Types


# 1. Basic Variables (no let/const needed in Python)

name="sonu"  # str (string)
print(name)
print(type(name))

experience_year=3.5 # float
print(experience_year)
print(type(experience_year))

age=30 # int
print(age)
print(type(age))

is_learning_python=True # bool (notice capital T/F)
print(is_learning_python)
print(type(is_learning_python))

current_offer=None # NoneType (similar to null in JS)
print(current_offer)
print(type(current_offer))


# 2. Multiple Assignment & Variable Swapping
a,b = 10,20
print(f"Before swap: a={a}, b={b}") # f tells Python that this is a formatted string. Python's f-string is very similar to JavaScript's Template Literals.
a,b =b,a  # Swap values without a temp(or third) variable
print(f"After swap: a={a}, b={b}")


# 3. f-strings (similar to JS template literals `${}`)
role="Full Stack Developer"
print(f"Hi, I am {name},a {role} with {experience_year} years of experience.")


# 4. Type Casting (converting one type to another)
num_str="42"
print("Initially:", num_str, type(num_str))
num_int= int(num_str)
print("After type casting:", num_int, type(num_int))

num_float=float(num_int)
print("After type casting",num_float,type(num_float))

back_to_str=str(num_int)
print("After type casting",back_to_str,type(back_to_str))

print(num_int + 8)
print(bool(0),bool(1),bool(""),bool("hi"))

# 5. String Slicing & Common Methods
text="  Python for AI  "
print(text)
clean_text=text.strip() # Removes extra spaces at start/end
print(clean_text)
print(clean_text.lower())   # convert in lower
print(clean_text.upper())   # convert in upper
print(clean_text.replace("AI","Backend"))
print(clean_text[0:6])         # "Python" (index 0 to 5)
print(clean_text[1:]) # remove 1st character from string
print(clean_text[-2]) # "AI" (last 2 characters)

# 6. Mutable vs Immutable Example

# Immutable: string
greeting = "hello"

# greeting[0]="H" # Raises TypeError!
new_greeting="H" + greeting[1:] 
print(new_greeting)

# Mutable: list
skills = ["React", "Node.js"]
skills.append("Python") # Modifies the same list in place
print(skills)


# 7. == vs is
list1 = [1,2,3]
list2 = [1,2,3]

list3 = list1

print(list1 == list2) # True  (same value)
print(list1 is list2) # False (different memory locations) -check value as well as memory location
print(list1 is list3)  # True  (same memory location)

# 8. Simple User Input Practice (uncomment to run interactively)
# user_name = input("Enter your name: ")
# print(f"Welcome to Python, {user_name}!")