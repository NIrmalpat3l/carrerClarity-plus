import shutil
import os

src = 'question_bank'
dst = 'public/question_bank'

if os.path.exists(dst):
    shutil.rmtree(dst)

shutil.copytree(src, dst)
print("Mirrored question_bank to public/question_bank successfully!")

