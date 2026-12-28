# File Handling in Python

filename = "sample_notes.txt"

# 1. Writing to a file ('w' creates or overwrites the file)
with open(filename,"w",encoding="utf-8") as file:
    file.write("Day 2: Learning File Handling in Python.\n")
    file.write("Using 'with' automatically closes the file.\n")

# 2. Appending to a file ('a' adds to the end without deleting old content)
with open(filename,"a",encoding="utf-8") as file:
    file.write("Appended line: Practice daily!\n")



# 3. Reading the entire file ('r')
with open(filename,"r", encoding="utf-8") as file:
    content = file.read()
    print("Full content:\n" + content)

# 4. Reading line by line (memory-efficient for large files)
print("Line by line:")
with open(filename,"r",encoding="utf-8") as file:
    for line in file:
        print(line,end="")