# 04 - Operators in Python

a,b=10,3

# 1. Arithmetic Operators
print("Add",a+b)
print("Sub",a-b)
print("Mul",a*b)
print("Div",a/b) # 3.3333... (always returns float)
print("Floor Div", a // b) # 3 (drops decimal)
print("Modulus",a % b) # 1 (remainder)
print("Power", a ** b)


# 2. Comparison Operators
print(a == b) #False
print(a != b) #True
print(a > b)  #True
print(a <= b) #False


# 3. Logical Operators (and, or, not)
is_logged_in= True
is_admin = False
print("and:", is_logged_in and is_admin) # False
print("or:", is_logged_in or is_admin)
print("not:", not is_admin)

# 4. Assignment Operators
count= 5
count += 3 # count = count + 3 -> 8
print("Count:",count)

count *= 2 # count = count * 2 -> 16
print("Count:",count)

# 5. Membership Operators (in, not in)
skills = ["Python", "FastAPI", "LangChain"]
print("Python" in skills)
print("Java" not in skills)

# 6. Identity Operators (is, is not)
val =None
print(val is None)
print(val is not None)