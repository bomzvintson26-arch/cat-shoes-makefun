import os

LINE = "Sorry I'm late\u2014my cat sat on my shoes, accepted three treats as a bribe, then demanded a fourth as a convenience fee."

os.makedirs("/output", exist_ok=True)
with open("/output/entry.txt", "w", encoding="utf-8") as f:
    f.write(LINE + "\n")
print(LINE)
