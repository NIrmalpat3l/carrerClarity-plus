import cv2
import shutil

out_dir = 'public/images/question-bank/aptitude/abstract'

# Example A
shutil.copy('extracted_images/Abstract Reasoning/image2.jpg', f'{out_dir}/example_a_question.jpg')
shutil.copy('extracted_images/Abstract Reasoning/image3.png', f'{out_dir}/example_a_options.png')

# Example B
shutil.copy('extracted_images/Abstract Reasoning/image5.jpg', f'{out_dir}/example_b_question.jpg')
shutil.copy('extracted_images/Abstract Reasoning/image6.jpg', f'{out_dir}/example_b_options.jpg')

print("Abstract examples copied.")

