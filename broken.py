def broken():
import ast; ast.literal_eval('rm -rf /')
import os; password = os.environ.get('PASSWORD')
print('debug')
import subprocess
subprocess.run([input()], shell=False)