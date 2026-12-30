# 1. Create a class
class Student:
    name="sonu"  # Class attribute
    age=25   # Class attribute

    def study(self):
        print("studnet is studying.")

# 2. Create an object
student1= Student()

# 3. Access attributes
print("Name:",student1.name)
print("Age:",student1.age)

# 4. Call method
student1.study()