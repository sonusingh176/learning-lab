# Conditional Statements

#  if / elif / else
score = 82

if score >= 90:
    grade = "A"
elif score >= 75:
    grade = "B"
elif score >= 50:
    grade = "C"
else:
    grade = "F"

print(f"Score: {score},Grade:{grade}")

# 2. Nested conditionals & logical operators
is_authenticated = True #
role ="admin"

if is_authenticated and role == "admin":
    print("Full access granted.")
elif is_authenticated:
    print("Read-only access granted.")
else:
    print("Plese log in.")

# 3. Ternary expression (one-line if/else)
status ="Pass" if score>=50 else "Fail"
print("Status:",status)

# 4. Truthy / Falsy checks (clean Python style)
items = []
if not items:    #check for empty lists/strings
    print("The list is empty.")


# 5. match / case (Python 3.10+ switch statement equivalent)
http_status = 200

match http_status:
    case 200:
        print("OK")
    case 401:
        print("Unauthorized")
    case 404:
        print("Not Found")
    case 500:
        print("Server Error")
    case _:
        print("Unknown status code")