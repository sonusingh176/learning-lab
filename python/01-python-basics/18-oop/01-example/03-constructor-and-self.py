"""
2. What is a Constructor?
Constructor is a special method that automatically runs when an object is created.

Python mein constructor ke liye __init__() method use hota hai.

"""

# Without constructor:
class Student:
    pass

student1 = Student()
# Object mein attributes add kiye, naa ki class me.
student1.name = "Sonu"
student1.age =25

print(student1.name)
print(student1.age)


# Python mein pass ek placeholder statement hai.
#Iska matlab hai: abhi yahan koi code nahi likhna, lekin Python ko error bhi nahi dena.

"""
Yahan:

- class Student: → Student naam ki class create kar rahe hain.
- pass → Class abhi empty hai. Future mein iske andar code likhenge.

"""


# With constructor:
class Employee:

    def __init__(self,name,salary):
        self.name = name # Instance attribute
        self.salary = salary # Instance attribute


# Create objects
employee1= Employee("sonu",50000)
employee2= Employee("Rahul",60000)


# Access attributes
print("Employee 1:",employee1.name, employee1.salary)
print("Employee 2:", employee2.name, employee2.salary)