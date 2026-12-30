"""
1. Types of Attributes in Python
Python OOP mein mainly two types of attributes hote hain:
1. Class Attributes
2. Instance Attributes


1. Class Attributes
Class attributes are variables defined directly inside a class and outside its methods.

2. Instance Attributes
Instance attributes are variables that belong to a particular object.



"""
class BankEmployee:
    bank = "SBI" #Class Attributes

    # __slots__ = ("name","salary")

    def __init__(self,name,salary):
        self.name = name #Instance Attributes
        self.salary = salary #Instance Attributes

bank_emp = BankEmployee("sonu",50000)
print(bank_emp.bank)
print(bank_emp.name)
print(bank_emp.salary)

#bahar se city attribute assign kar rahe hai.BankEmployee ke liye, 
bank_emp.city ="patna"
print(bank_emp.city)



print("--------------------------------------")
# =============================================================
"""
 __slots__ ka use karke hum restrict kar sakte hain
  ki object ke andar sirf specified instance attributes hi create hon.
"""
# Prevent adding extra attributes from outside the class
# Using __slots__
class ProductDetails:

    name="Asus Laptop"

    __slots__ = ("rating", "comment")

    def __init__(self, rating, comment):
        self.rating = rating
        self.comment = comment

product1= ProductDetails(5,"Excellent product")
print(f"Name: {product1.name}, Rating: {product1.rating}, Comment: {product1.comment}")
# Try adding a new attribute
#product1.price=70000 
"""
 AttributeError: 'ProductDetails' object has no attribute 'price'
"""

print("--------------------------------------")
#=========Example 2 using private attributes==========================================
# private attributes ko class se bahar access nahi kar sakte .
# if we want to access then we have define a function inside class and then using that function we are able to access private attribute.

class BankAccount:
    
    bank_name ="SBI"

    def __init__(self,account_holder,balance):
        self.account_holder = account_holder  # Public attribute
        self.__balance = balance      # Private attribute

    # Method to access private attribute
    def  get_balance(self):
        return self.__balance


account1 = BankAccount("sonu",50000)


# Access public attributes
print(f"Bank :{account1.bank_name} , Account Holder: {account1.account_holder}")

# Access private attribute using method
print("Balance:",account1.get_balance())

# Direct access (will generate AttributeError)
# print(account1.__balance)

# this way you can access private attributes. but don't use this
# print(account1._BankAccount__balance)



print("--------------------------------------")

# Important Attribute Inspection Methods

# 1. __dict__   - se instance attributes check karo.
print("Using __dict__:")
print(bank_emp.__dict__)

# 2. vars()   -se attributes check karo.
print("Using vars():")
print(vars(bank_emp))


# 3. dir()  -se available attributes and methods check karo.

print("Using dir():")
print(dir(bank_emp))