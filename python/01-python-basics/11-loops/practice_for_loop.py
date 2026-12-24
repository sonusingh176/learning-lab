# 11 - Loops in Python


numbers_list= range(1,10)
print(list(numbers_list))


even_number =range(2,11,2)
print(list(even_number))




# 1. for loop with range(start, stop, step)
# print("Even numbers from 2 to 10:")

x=["html","css","js"]
for sub in x:
    print(sub)


for sub in x:
    print(sub, end=" ")
print()

name="sonu"
for n in name:
    print(n,end=" ")
print()

student ={
    "name":"sonu",
    "age":50,
    "course":"python"
}
for key, value in student.items():
    print(key,":" , value)

fruits = ["apple","orange","banana"]
for index, fruit in enumerate(fruits):
    print(index,":", fruit)

title ="python is good"
for letter in enumerate(title):
    print(letter)

for index, letter in enumerate(title):
    print(index,":",letter)

for n in range(2,11,2):
    print(n, end=" ") #prints a space instead of a new line
print()



#  Looping with enumerate() (index + value)
topics = ["FastAPI", "RAG", "LangChain"]
for index, topic in enumerate(topics, start=1):
    print(f"{index}. {topic}")

#  Looping through two lists together with zip()
names = ["Alice", "Bob"]
scores = [90, 85]

for name,mark in zip(names,scores):
    print(name ,"scored",mark)
    # print(f"{name} scored {mark}")

for i in range(10,0,-1):
    print("i: ", i)

#even number check
for num in range(1,11):
    if num % 2 ==0:
        print(num)

for num in range(1, 11):
    print("2 x",num,"=",2*num)


for num in range(1,6):
    print(num)
else:
    print("Loop completed")

    # 5. break, continue, and pass
for num in range(1,7):
    if num == 2:
        continue
    if num == 5:
        break
    print("Num: ",num)