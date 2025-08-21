import random

arts = [
    r"""
H   H EEEEE L     L      OOO       W   W  OOO  RRRR  L     DDDD  !!
H   H E     L     L     O   O      W W W O   O R   R L     D   D !!
HHHHH EEEEE L     L     O   O      W W W O   O RRRR  L     D   D !!
H   H E     L     L     O   O  ,,   W W  O   O R   R L     D   D
H   H EEEEE LLLLL LLLLL  OOO  ,,    W W   OOO  R   R LLLLL DDDD  !!
""",
    r"""
.--.     /\                ____
'--'    /__\    (^._.^)~ <(o.o )>
""",
    r"""
.g@8g.  db
'Y8@P' d88b
""",
    r"""
:$#$: "4b. ':.
:$#$:   "4b. ':.
""",
]

if __name__ == "__main__":
    print(random.choice(arts))
