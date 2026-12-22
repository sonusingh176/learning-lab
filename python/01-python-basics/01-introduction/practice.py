# 01 - Installation and Setup Verification Script
import sys
import platform

print("Python is installed and working!")
print("Python Version:", sys.version)
print("Executable Path:", sys.executable)
print("Operating System:", platform.system(), platform.release())

# Quick check for Python 3.10+
major, minor = sys.version_info.major, sys.version_info.minor
print(f"Running Python {major}.{minor}")
