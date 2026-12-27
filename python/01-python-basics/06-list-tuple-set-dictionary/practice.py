# 06 - List, Tuple, Set, and Dictionary

# 1. LIST: Ordered, mutable, allows duplicates (like JS Array)
skills = ["React", "Node.js", "Python", "React"]
skills.append("FastAPI") # Add to end
print("skills:",skills)
skills.remove("Node.js") # Remove first matching value
print("skills:",skills)

skills[0] = "Next.js" # Update by index
print("skills:",skills)

print("List:", skills)



























# 2. TUPLE: Ordered, immutable, allows duplicates
coordinates = (22.7196, 75.8577)  # Latitude, Longitude
lat, lon = coordinates            # Tuple unpacking
print(f"Tuple unpacked: lat={lat}, lon={lon}")
# coordinates[0] = 23.0           # TypeError: tuples cannot be changed

# Single-item tuple needs a trailing comma!
single_tuple = ("only_one")
print(type(single_tuple))

# 3. SET: Unordered, mutable, NO duplicates (great for deduplication)
tags = {"python", "ai", "fastapi", "python"}
print("Set (no duplicates):",tags)
tags.add("langchain")
print("SET tags :",tags)
tags.discard("python") # Safe remove (no error if not found)
print("SET tags :",tags)


set_a={1,2,3}
set_b={3,4,5}
print("Union:",set_a | set_b)
print("Intersection:",set_a & set_b)
print("Difference:",set_a - set_b)

set1 = {1, 2, 3, 4, 5}
set2 = {2, 3}
set3 = {4, 5}

result = set1.difference(set2, set3)
print(result)


# 4. DICTIONARY: Key-value pairs, mutable, unique keys (like JS Object)
developer ={
    "name":"sonu",
    "role":"Full Stack Developer",
    "experience":3.5
}

developer["learning"] = "Python" # Add new key-value pair
print("Dev Obj:",developer)
print("Name",developer["name"]) #access value using key

print("Safe get:", developer.get("salary", "Not specified"))


for key, value in developer.items():
    print(f" {key}:{value}")