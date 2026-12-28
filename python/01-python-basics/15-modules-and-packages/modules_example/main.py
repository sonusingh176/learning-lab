import calculator # Import complete module 
from greetings import say_hello # Import only a specific function

add_result = calculator.add(10,5)

sub_result = calculator.subtract(8,5)

print(add_result)
print(sub_result)

print("Square Root:", calculator.square_root(25))



message = say_hello("Sonu")
print(message)


# How does it work?

# - import calculator loads the calculator module.
# - calculator.add(10, 5) calls the add() function from that module.
# - The function returns 15.