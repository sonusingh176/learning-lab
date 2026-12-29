# Create a class

class Student:
    name = "Unknown"
    age =0

    def greet(self,name):
        print("hello,",name)

    def study(self):
        print(self.name,"is studying")
    
    

# Create first object
student1= Student()
student1.name ="Sonu"
student1.age=22


# Create second object
student2 = Student()
student2.name = "Rahul"
student2.age = 22


student3 = Student()
student3.name = "Gaurav"
student3.age = 12


# Access first object
print("Student 1:",student1.name,student1.age)
student1.study()

print("--------------------------")
# Access second object
print("Student 2:", student2.name,student2.age)
student2.study()

print("--------------------------")
student3.greet("Gaurav")
print("Student 3:", student3.name,student3.age)
student3.study()