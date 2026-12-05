import sys; sys.path.append('scripts')
import generate_epps_txt as get

for i, l in enumerate(get.cleaned_lines):
    if '48' in l or '162' in l:
        print(f"Index {i}: {repr(l)}")

