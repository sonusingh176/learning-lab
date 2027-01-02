#Parent Class
class CompanyEmployee:
    
    def __init__(self,name,salary):
        self.name = name
        self.salary = salary
    
    def show_details(self):
        print(f"Name:{self.name}")
        print(f"Salary:{self.salary}")

    def login(self):
        print(f"{self.name} logged in.")

# Child Class
class ITEmployee(CompanyEmployee):
    pass


# Create object
it_employee = ITEmployee("sonu",50000)

# Access parent class attributes
print(it_employee.name)
print(it_employee.salary)

print("---------------------------")

# Access parent class methods
it_employee.show_details()
it_employee.login()