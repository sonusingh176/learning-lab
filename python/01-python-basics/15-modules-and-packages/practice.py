#  - Modules and Packages

# 1. Importing a full built-in module
import math
print("Square root of 16:",math.sqrt(16))


# 2. Import the entire module with an alias
import datetime as dt

print(dt.datetime.now())
# Yahan dt poore datetime module ka alias hai.


# 2. Importing a specific function with an alias
#import datetime as dt from datetime  # ❌ SyntaxError
from datetime import datetime as dt

print(dt.now())

print("Current time:", dt.now().strftime("%Y-%m-%d %H:%M:%S"))

# JavaScript reference

# import * as dt from "./datetime.js";

# import { datetime as dt } from "./datetime.js";

# 3. Exploring what is inside a module using dir()
import random
print("Random number (1-10):",random.randint(1,10))
print("Choice from list:",random.choice(["FastAPI", "LangChain", "RAG"]))


