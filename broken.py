def broken(:
eval('rm -rf /')
import os
password = os.environ.get('PASSWORD')
print('debug')
import subprocess
subprocess.run([input()], shell=False)