# 05 - Strings in Python

# 1. Creating strings & f-strings
name="sonu"
track="Python for AI"
print(f"Learning {track} with {name}")

# 2. Indexing & Slicing [start:stop:step]
text="Hello Python"
print("First char",text[0])
print("Last char",text[-1])
print("Slice [0:5]",text[0:5])
print("Slice [6:]",text[6:])
print("Reversed:",text[::-1])

# 3. Common String Methods
raw = "   hello, world, python   "
cleaned = raw.strip()
print("strip:",cleaned)
print("upper:", cleaned.upper())
print("title:", cleaned.title())
print("replace:", cleaned.replace("world","AI"))

# 4. split() and join()
items = cleaned.split(", ")          # Converts string -> list
print("split:", items)               # ['hello', 'world', 'python']

joined = " | ".join(items)           # Converts list -> string
print("join:", joined)

# 5. Checking string content
print(cleaned.startswith("hello"))
print(cleaned.endswith("python"))
print("12345".isdigit())
print("Pyhon".isalpha())

# 6. Find vs Count
sentence = "python is easy and python is powerful"
print("count 'python':", sentence.count("python"))  # 2
print("find 'easy':", sentence.find("easy"))