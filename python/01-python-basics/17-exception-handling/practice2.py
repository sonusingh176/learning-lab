def check_voting_eligibility():
    
    try:
        age = int(input("Enter your age:"))

        if age < 0:
            print("Age cannot be negative!")

        elif age>=18:
            print("you are eligible to vote")

        else: 
            print("You are not eligible to vote yet.")

    except ValueError:
        print("Invalid input! Please enter a valid number.")

# Function call
check_voting_eligibility()