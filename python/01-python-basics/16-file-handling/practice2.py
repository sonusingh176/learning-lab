filename = "sample_notes_2.txt"


# 1. readline() - Read one line at a time
print("Using readline():")

with open(filename,"r",encoding="utf-8") as file:
    first_line= file.readline()
    second_line=file.readline()
    third_line=file.readline()

    print(first_line, end="")
    print(second_line, end="")
    print(third_line, end="")

# 2. readlines() - Read all lines into a list
with open(filename,"r",encoding="utf-8") as file:
    lines = file.readlines()

    print(lines)
    print("Type:", type(lines))
    print("First line:", lines[0])
    print("Second line:", lines[1])


