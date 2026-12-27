# # 1. insert() - Add an item at a specific index
# fruits = ["Apple", "Mango"]
# fruits.insert(1,"Banana")
# print("Insert:", fruits)

# # 2. append() - Add a single item at the end
# colors = ["Red", "Blue"]
# colors.append("Green")
# print("append:",colors)

# # 3. count() - Count occurrences of an item
# numbers=[10,20,30,10,5,10]
# print("count:",numbers.count(10))

# # 4. clear() - Remove all items
# cities=["indore","delhi","patna"]
# print("clear",cities)
# cities.clear()
# print("clear",cities)

# # 5. copy() - Create a shallow copy
language= ["python","javascrit","php"]
print("original:",language)
new_language= language.copy()
print("copy:",new_language)

print("same list/object:",language is new_language)

print(id(language))
print(id(new_language))





# # 6. extend() - Add multiple items
# skills =["React", "Node.js"]
# skills.extend(["Laravel","Python"])
# print("extend:",skills)


# # 7. index() - Get the index of an item
# animals=["Dog","Cat","Lion","Cat"]
# print("index:",animals.index("Cat"))

# # 8. pop() - Remove and return an item
# vehicles = ["Car", "Bike", "Bus"]
# removed_vehicle = vehicles.pop()
# print("pop removed:", removed_vehicle)
# print("pop list:", vehicles)
# vehicles.pop(1)
# print("pop list:", vehicles)

# # 9. remove() - Remove the first matching value
# subjects = ["Math", "English", "Science", "English"]
# subjects.remove("English")
# print("remove",subjects)

# # 10. reverse() - Reverse the current order
# days= ["Monday", "Tuesday", "Wednesday"]
# print("item index:",days.index("Monday"))
# days.reverse()
# print("reverse",days)
# print("item index:",days.index("Monday"))

# # 11. sort() - Sort in ascending order
# scores = [80, 30, 90, 50]
# scores.sort()
# print("sort ascending:", scores)

# # Sort in descending order
# scores.sort(reverse=True)
# print("sort descending:", scores)