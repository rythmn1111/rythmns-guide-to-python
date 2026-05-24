export type Example = {
  title: string;
  code: string;
  output?: string;
};

export type Topic = {
  id: string;
  title: string;
  definition: string;
  details: string[];
  examples: Example[];
};

export type Section = {
  id: string;
  title: string;
  emoji: string;
  description: string;
  topics: Topic[];
};

export const curriculum: Section[] = [
  // ============================================================
  // 1. GETTING STARTED
  // ============================================================
  {
    id: "getting-started",
    title: "Getting Started",
    emoji: "🚀",
    description: "Install Python, write your first program, and learn how the interpreter works.",
    topics: [
      {
        id: "what-is-python",
        title: "What is Python?",
        definition:
          "Python is a high-level, interpreted, dynamically-typed general-purpose programming language created by Guido van Rossum in 1991. It emphasizes readability with clean indentation-based syntax.",
        details: [
          "Interpreted: code runs line by line, no compile step needed.",
          "Dynamically typed: variable types are determined at runtime.",
          "Multi-paradigm: supports procedural, object-oriented, and functional styles.",
          "Huge standard library + a massive ecosystem (PyPI has 500k+ packages).",
          "Most popular language for data science, AI/ML, scripting, web backends, and automation.",
          "Current major version is Python 3 — Python 2 is dead, do not use it.",
        ],
        examples: [
          {
            title: "Your first Python program",
            code: `print("Hello, World!")`,
            output: `Hello, World!`,
          },
          {
            title: "Python as a calculator",
            code: `print(2 + 3)
print(10 * 5)
print(2 ** 10)   # 2 to the power of 10`,
            output: `5
50
1024`,
          },
        ],
      },
      {
        id: "installation",
        title: "Installation & Setup",
        definition:
          "Before writing Python you need the interpreter installed and a place to write code (an editor or IDE).",
        details: [
          "Download from python.org or use a package manager (brew on macOS, apt on Linux, winget on Windows).",
          "On macOS/Linux: check with `python3 --version` in a terminal.",
          "Install VS Code + the Python extension as a beginner-friendly editor.",
          "`pip` is Python's package installer — comes with Python 3.",
          "Use virtual environments (`python -m venv .venv`) to isolate per-project dependencies.",
          "Jupyter Notebook / JupyterLab is the standard tool for data-science workflows.",
        ],
        examples: [
          {
            title: "Check your install",
            code: `# in a terminal, not in Python
python3 --version
pip3 --version`,
            output: `Python 3.12.4
pip 24.1.2`,
          },
          {
            title: "Create a virtual environment",
            code: `# in a terminal
python3 -m venv .venv
source .venv/bin/activate     # macOS / Linux
.venv\\Scripts\\activate        # Windows

pip install numpy pandas matplotlib`,
          },
          {
            title: "Run a Python file",
            code: `# save this as hello.py, then run:  python3 hello.py
print("Running from a file!")`,
            output: `Running from a file!`,
          },
        ],
      },
      {
        id: "comments",
        title: "Comments",
        definition:
          "Comments are notes for humans — the Python interpreter ignores them. They explain WHY the code exists, not what it does.",
        details: [
          "Single-line comment starts with `#`.",
          "Multi-line: use multiple `#` lines, OR a triple-quoted string (technically a string literal, but commonly used).",
          "Use a docstring (triple-quoted string at the top of a function/class/module) to document its purpose.",
          "Good code is mostly self-explanatory — over-commenting adds noise.",
        ],
        examples: [
          {
            title: "Single-line and inline",
            code: `# This is a single-line comment
x = 10  # inline comment after code
y = 20  # another value
print(x + y)`,
            output: `30`,
          },
          {
            title: "Multi-line comment style",
            code: `# This program greets the user
# It asks for their name
# Then prints a hello message

name = "Alice"
print("Hello,", name)`,
            output: `Hello, Alice`,
          },
          {
            title: "Docstring",
            code: `def add(a, b):
    """Return the sum of two numbers."""
    return a + b

print(add.__doc__)`,
            output: `Return the sum of two numbers.`,
          },
        ],
      },
    ],
  },

  // ============================================================
  // 2. VARIABLES & DATA TYPES
  // ============================================================
  {
    id: "variables-and-types",
    title: "Variables & Data Types",
    emoji: "📦",
    description: "Storing values, the built-in types, and converting between them.",
    topics: [
      {
        id: "variables",
        title: "Variables",
        definition:
          "A variable is a named reference to a value stored in memory. In Python you don't declare a type — assigning a value with `=` creates the variable.",
        details: [
          "Created the moment a value is assigned: `x = 5`.",
          "Names must start with a letter or `_`, then letters / digits / underscores.",
          "Case-sensitive: `age`, `Age`, `AGE` are three different variables.",
          "Cannot use Python keywords (`if`, `for`, `class`, ...) as names.",
          "Convention: `snake_case` for variables/functions, `ALL_CAPS` for constants, `PascalCase` for classes.",
          "Dynamically typed — you can reassign to a value of a different type.",
          "Use descriptive names: `user_age` is better than `x`.",
        ],
        examples: [
          {
            title: "Basic assignment",
            code: `name = "Alice"
age = 25
height = 5.6
is_student = True

print(name)
print(age)
print(height)
print(is_student)`,
            output: `Alice
25
5.6
True`,
          },
          {
            title: "Multiple assignment",
            code: `# assign the same value to many names
a = b = c = 0
print(a, b, c)

# assign different values in one line
x, y, z = 1, 2, 3
print(x, y, z)

# swap two variables — no temp needed
x, y = y, x
print(x, y)`,
            output: `0 0 0
1 2 3
2 1`,
          },
          {
            title: "Reassigning to a different type",
            code: `value = 10
print(value, type(value))

value = "now I'm a string"
print(value, type(value))

value = [1, 2, 3]
print(value, type(value))`,
            output: `10 <class 'int'>
now I'm a string <class 'str'>
[1, 2, 3] <class 'list'>`,
          },
          {
            title: "Naming rules — what's legal",
            code: `# Legal
my_var = 1
_private = 2
user2 = 3
PI = 3.14159

# Illegal — would raise SyntaxError
# 2user = 1   <- can't start with digit
# my-var = 1  <- hyphen not allowed
# class = 1   <- 'class' is a keyword

print(my_var, _private, user2, PI)`,
            output: `1 2 3 3.14159`,
          },
        ],
      },
      {
        id: "data-types",
        title: "Built-in Data Types",
        definition:
          "Python has a small set of built-in types covering numbers, text, sequences, mappings, sets, and a few special values like None and bool.",
        details: [
          "Numeric: `int`, `float`, `complex`.",
          "Text: `str`.",
          "Boolean: `bool` (subtype of int — `True == 1`, `False == 0`).",
          "Sequence: `list`, `tuple`, `range`.",
          "Mapping: `dict`.",
          "Set: `set`, `frozenset`.",
          "Binary: `bytes`, `bytearray`, `memoryview`.",
          "None: the `NoneType` singleton — represents absence of a value.",
          "Use `type(x)` to inspect, and `isinstance(x, T)` to check.",
        ],
        examples: [
          {
            title: "Inspecting types",
            code: `print(type(42))
print(type(3.14))
print(type("hello"))
print(type(True))
print(type([1, 2, 3]))
print(type((1, 2)))
print(type({"a": 1}))
print(type({1, 2, 3}))
print(type(None))`,
            output: `<class 'int'>
<class 'float'>
<class 'str'>
<class 'bool'>
<class 'list'>
<class 'tuple'>
<class 'dict'>
<class 'set'>
<class 'NoneType'>`,
          },
          {
            title: "isinstance check",
            code: `x = 10
print(isinstance(x, int))
print(isinstance(x, (int, float)))   # tuple = either
print(isinstance("hi", str))
print(isinstance(True, int))         # True! bool is a subclass of int`,
            output: `True
True
True
True`,
          },
        ],
      },
      {
        id: "numbers",
        title: "Numbers (int, float, complex)",
        definition:
          "Python has three numeric types: integers (whole numbers, unlimited size), floats (decimal, IEEE-754 double), and complex (real + imaginary).",
        details: [
          "`int` has unlimited precision in Python — no overflow.",
          "`float` is a 64-bit double — finite precision, watch for rounding errors.",
          "Underscores are allowed for readability: `1_000_000`.",
          "Hex `0xFF`, octal `0o17`, binary `0b1010` literals supported.",
          "`complex` written as `2 + 3j` (`j` is the imaginary unit).",
          "Use `abs()`, `round()`, `pow()`, and the `math` module for more operations.",
        ],
        examples: [
          {
            title: "Integers",
            code: `a = 100
b = 1_000_000        # underscores for readability
c = 0xFF             # hex (255)
d = 0b1010           # binary (10)
e = 2 ** 100         # huge — no overflow

print(a, b, c, d)
print(e)`,
            output: `100 1000000 255 10
1267650600228229401496703205376`,
          },
          {
            title: "Floats",
            code: `pi = 3.14159
big = 2.5e6          # scientific notation = 2,500,000
tiny = 1.6e-19

print(pi, big, tiny)
print(0.1 + 0.2)     # classic floating-point surprise
print(round(0.1 + 0.2, 2))`,
            output: `3.14159 2500000.0 1.6e-19
0.30000000000000004
0.3`,
          },
          {
            title: "Math operations",
            code: `print(7 + 3)     # 10
print(7 - 3)     # 4
print(7 * 3)     # 21
print(7 / 3)     # 2.333... (true division -> float)
print(7 // 3)    # 2 (floor division)
print(7 % 3)     # 1 (modulo / remainder)
print(7 ** 3)    # 343 (exponent)
print(abs(-5))   # 5
print(round(3.7))# 4`,
            output: `10
4
21
2.3333333333333335
2
1
343
5
4`,
          },
          {
            title: "The math module",
            code: `import math

print(math.pi)
print(math.sqrt(16))
print(math.floor(2.9))
print(math.ceil(2.1))
print(math.log(100, 10))
print(math.factorial(5))`,
            output: `3.141592653589793
4.0
2
3
2.0
120`,
          },
        ],
      },
      {
        id: "booleans",
        title: "Booleans",
        definition:
          "A boolean is a value that's either `True` or `False`. Booleans are the result of comparisons and the input to `if`/`while` conditions.",
        details: [
          "Two values only: `True` and `False` (capitalized).",
          "Internally, `True == 1` and `False == 0` — bool is a subclass of int.",
          "Many values are 'falsy': `0`, `0.0`, `\"\"`, `[]`, `()`, `{}`, `None`. Everything else is 'truthy'.",
          "Use `bool(x)` to coerce a value to its truthiness.",
          "Logical operators: `and`, `or`, `not`.",
        ],
        examples: [
          {
            title: "Boolean basics",
            code: `print(True)
print(False)
print(type(True))

x = 5 > 3
print(x)`,
            output: `True
False
<class 'bool'>
True`,
          },
          {
            title: "Truthiness",
            code: `print(bool(0))       # False
print(bool(1))       # True
print(bool(""))      # False
print(bool("hi"))    # True
print(bool([]))      # False
print(bool([0]))     # True — non-empty list
print(bool(None))    # False`,
            output: `False
True
False
True
False
True
False`,
          },
          {
            title: "Booleans behave like 1 and 0",
            code: `print(True + True)        # 2
print(True * 5)           # 5
print(sum([True, False, True, True]))   # 3`,
            output: `2
5
3`,
          },
        ],
      },
      {
        id: "type-conversion",
        title: "Type Conversion (Casting)",
        definition:
          "Converting a value from one type to another using built-in functions: `int()`, `float()`, `str()`, `bool()`, `list()`, `tuple()`, `set()`, `dict()`.",
        details: [
          "Implicit conversion: Python upgrades types automatically (e.g. `int + float -> float`).",
          "Explicit conversion: you call the type's constructor.",
          "Converting `str` to `int`: only works if the string is a valid integer literal.",
          "Converting `float` to `int` truncates toward zero — does NOT round.",
          "Useful when reading user input — `input()` always returns a string.",
        ],
        examples: [
          {
            title: "Number ↔ string",
            code: `# string to number
print(int("42") + 1)
print(float("3.14") * 2)

# number to string
age = 25
print("I am " + str(age) + " years old")`,
            output: `43
6.28
I am 25 years old`,
          },
          {
            title: "Float to int truncates",
            code: `print(int(3.9))    # 3, not 4
print(int(-3.9))   # -3, not -4
print(round(3.9))  # 4 — round() actually rounds`,
            output: `3
-3
4`,
          },
          {
            title: "Implicit conversion",
            code: `result = 5 + 2.0       # int + float -> float
print(result, type(result))

result = True + 1      # bool + int -> int
print(result, type(result))`,
            output: `7.0 <class 'float'>
2 <class 'int'>`,
          },
          {
            title: "Container conversions",
            code: `print(list("abc"))         # ['a', 'b', 'c']
print(tuple([1, 2, 3]))    # (1, 2, 3)
print(set([1, 1, 2, 3]))   # {1, 2, 3} — duplicates removed
print(dict([("a", 1), ("b", 2)]))`,
            output: `['a', 'b', 'c']
(1, 2, 3)
{1, 2, 3}
{'a': 1, 'b': 2}`,
          },
        ],
      },
      {
        id: "input-output",
        title: "Input & Output",
        definition:
          "`print()` writes to the screen. `input()` reads a line of text from the user (always returns a string).",
        details: [
          "`print(*objects, sep=' ', end='\\n')` — joins args with `sep` and ends with `end`.",
          "`input(prompt)` shows the prompt, waits for the user to type and press Enter.",
          "`input()` always returns `str` — convert with `int()`, `float()`, etc. as needed.",
          "Format strings (f-strings) are the modern way to embed values: `f\"hi {name}\"`.",
        ],
        examples: [
          {
            title: "print() options",
            code: `print("hello", "world")               # default sep=" "
print("hello", "world", sep="-")
print("no newline", end=" ")
print("here")`,
            output: `hello world
hello-world
no newline here`,
          },
          {
            title: "Reading input",
            code: `name = input("What is your name? ")
age = int(input("How old are you? "))
print(f"Hi {name}, in 5 years you'll be {age + 5}")`,
            output: `What is your name? Alice
How old are you? 25
Hi Alice, in 5 years you'll be 30`,
          },
          {
            title: "f-strings",
            code: `name = "Bob"
score = 92.557

print(f"{name} scored {score}")
print(f"{name} scored {score:.1f}")        # 1 decimal place
print(f"{name:>10} | {score:>6.2f}")       # right-align in width
print(f"{name=}, {score=}")                # debug form (Python 3.8+)`,
            output: `Bob scored 92.557
Bob scored 92.6
       Bob |  92.56
name='Bob', score=92.557`,
          },
        ],
      },
    ],
  },

  // ============================================================
  // 3. STRINGS
  // ============================================================
  {
    id: "strings",
    title: "Strings",
    emoji: "🔤",
    description: "Working with text — indexing, slicing, methods, and formatting.",
    topics: [
      {
        id: "string-basics",
        title: "String Basics",
        definition:
          "A string is an immutable sequence of Unicode characters. Create one with single, double, or triple quotes.",
        details: [
          "Single `'...'` and double `\"...\"` are equivalent — pick one for consistency.",
          "Triple-quoted `'''...'''` or `\"\"\"...\"\"\"` allow multiple lines.",
          "Strings are immutable — methods return a new string, they don't modify in place.",
          "Concatenate with `+`, repeat with `*`.",
          "`len(s)` returns the number of characters.",
          "Use a backslash `\\` for escape sequences: `\\n` newline, `\\t` tab, `\\\\` backslash, `\\\"` quote.",
          "Prefix with `r` for a raw string (no escape processing): `r\"C:\\new\"`.",
        ],
        examples: [
          {
            title: "Creating strings",
            code: `a = 'single quotes'
b = "double quotes"
c = """triple
quotes
spans lines"""
d = "Tom's car"            # double avoids escaping
e = 'She said "hi"'        # single avoids escaping

print(a)
print(b)
print(c)
print(d)
print(e)`,
            output: `single quotes
double quotes
triple
quotes
spans lines
Tom's car
She said "hi"`,
          },
          {
            title: "Concatenation, repetition, length",
            code: `first = "hello"
last = "world"

print(first + " " + last)
print("ha" * 3)
print(len(first))`,
            output: `hello world
hahaha
5`,
          },
          {
            title: "Escape sequences and raw strings",
            code: `print("line1\\nline2")
print("col1\\tcol2")
print("path: C:\\\\new\\\\file")
print(r"path: C:\\new\\file")    # raw — backslashes literal`,
            output: `line1
line2
col1	col2
path: C:\\new\\file
path: C:\\new\\file`,
          },
        ],
      },
      {
        id: "string-indexing-slicing",
        title: "Indexing & Slicing",
        definition:
          "Access individual characters by index `s[i]`, or a substring with a slice `s[start:stop:step]`.",
        details: [
          "Indexing is 0-based: `s[0]` is the first character.",
          "Negative indices count from the end: `s[-1]` is the last character.",
          "Slicing returns a new string — start is inclusive, stop is exclusive.",
          "Omit start (defaults to 0), stop (defaults to len), or step (defaults to 1).",
          "`s[::-1]` reverses the string — handy idiom.",
          "Out-of-range indexing raises `IndexError`; out-of-range slicing does NOT.",
        ],
        examples: [
          {
            title: "Indexing",
            code: `word = "Python"
print(word[0])     # P
print(word[1])     # y
print(word[-1])    # n
print(word[-2])    # o`,
            output: `P
y
n
o`,
          },
          {
            title: "Slicing",
            code: `s = "Hello, World!"

print(s[0:5])     # 'Hello'
print(s[7:])      # 'World!'
print(s[:5])      # 'Hello'
print(s[-6:])     # 'World!'
print(s[::2])     # every 2nd char
print(s[::-1])    # reversed`,
            output: `Hello
World!
Hello
World!
Hlo ol!
!dlroW ,olleH`,
          },
          {
            title: "Slicing is safe at the edges",
            code: `s = "abc"
print(s[0:100])    # no error — clipped
print(s[5:10])     # empty string`,
            output: `abc
`,
          },
        ],
      },
      {
        id: "string-methods",
        title: "String Methods",
        definition:
          "Strings come with a rich set of built-in methods for searching, transforming, and splitting text. All return a new string.",
        details: [
          "Case: `lower()`, `upper()`, `title()`, `capitalize()`, `swapcase()`.",
          "Whitespace: `strip()`, `lstrip()`, `rstrip()`.",
          "Search: `find()`, `index()`, `count()`, `startswith()`, `endswith()`, `in` operator.",
          "Replace: `replace(old, new)`.",
          "Split / join: `split(sep)`, `rsplit()`, `splitlines()`, `\"sep\".join(iterable)`.",
          "Tests: `isalpha()`, `isdigit()`, `isalnum()`, `isspace()`, `isupper()`, `islower()`.",
          "Padding: `ljust()`, `rjust()`, `center()`, `zfill()`.",
        ],
        examples: [
          {
            title: "Case methods",
            code: `s = "Hello World"
print(s.lower())
print(s.upper())
print(s.title())
print("hello world".capitalize())
print(s.swapcase())`,
            output: `hello world
HELLO WORLD
Hello World
Hello world
hELLO wORLD`,
          },
          {
            title: "Whitespace and replace",
            code: `s = "   spaced out   "
print(repr(s.strip()))
print(repr(s.lstrip()))
print(repr(s.rstrip()))

print("apple pie".replace("apple", "cherry"))`,
            output: `'spaced out'
'spaced out   '
'   spaced out'
cherry pie`,
          },
          {
            title: "Search and contains",
            code: `s = "the quick brown fox"

print(s.find("quick"))      # 4 (index where it starts)
print(s.find("zzz"))        # -1 (not found)
print(s.count("o"))         # 2
print("fox" in s)           # True
print(s.startswith("the"))  # True
print(s.endswith("dog"))    # False`,
            output: `4
-1
2
True
True
False`,
          },
          {
            title: "split() and join()",
            code: `csv = "alice,bob,charlie"
parts = csv.split(",")
print(parts)

joined = " | ".join(parts)
print(joined)

# split lines of multi-line text
text = "line1\\nline2\\nline3"
print(text.splitlines())`,
            output: `['alice', 'bob', 'charlie']
alice | bob | charlie
['line1', 'line2', 'line3']`,
          },
          {
            title: "Type tests and padding",
            code: `print("abc123".isalnum())
print("abc".isalpha())
print("123".isdigit())
print("   ".isspace())

print("42".zfill(5))         # pad with zeros
print("hi".center(10, "*"))
print("hi".ljust(8, "."))`,
            output: `True
True
True
True
00042
****hi****
hi......`,
          },
        ],
      },
      {
        id: "string-formatting",
        title: "String Formatting (f-strings)",
        definition:
          "f-strings (Python 3.6+) embed expressions inside string literals using `{...}`. They're the modern, fast, readable way to build formatted strings.",
        details: [
          "Prefix with `f` or `F`: `f\"hello {name}\"`.",
          "Any expression goes inside the braces — `{1 + 2}`, `{user.name}`, `{xs[0]}`.",
          "Format spec after a colon: `{value:.2f}`, `{value:>10}`, `{value:,}`.",
          "Common specs: `.2f` (2 decimals), `,` (thousands separator), `>`/`<`/`^` (right/left/center align), `0` (zero-pad).",
          "Older alternatives: `'%s %d' % (name, age)` and `'{} {}'.format(...)` — use f-strings instead.",
        ],
        examples: [
          {
            title: "Basics",
            code: `name = "Alice"
age = 30
print(f"{name} is {age} years old")
print(f"Next year: {age + 1}")`,
            output: `Alice is 30 years old
Next year: 31`,
          },
          {
            title: "Number formatting",
            code: `price = 1234.5678
print(f"{price:.2f}")        # 2 decimals
print(f"{price:,.2f}")       # thousands separator
print(f"{price:10.2f}")      # min width 10
print(f"{price:010.2f}")     # zero-padded
print(f"{0.85:.0%}")         # percent
print(f"{255:b}")            # binary
print(f"{255:x}")            # hex`,
            output: `1234.57
1,234.57
   1234.57
0001234.57
85%
11111111
ff`,
          },
          {
            title: "Alignment",
            code: `for word in ["hi", "hello", "hey there"]:
    print(f"|{word:<10}|{word:>10}|{word:^10}|")`,
            output: `|hi        |        hi|    hi    |
|hello     |     hello|  hello   |
|hey there |  hey there|hey there |`,
          },
        ],
      },
    ],
  },

  // ============================================================
  // 4. OPERATORS
  // ============================================================
  {
    id: "operators",
    title: "Operators",
    emoji: "➕",
    description: "Symbols that perform operations on values — arithmetic, comparison, logical, etc.",
    topics: [
      {
        id: "arithmetic-operators",
        title: "Arithmetic Operators",
        definition:
          "Operators that perform math on numbers. Some also work on sequences (`+` concatenates, `*` repeats).",
        details: [
          "`+` add, `-` subtract, `*` multiply, `/` true division (always float).",
          "`//` floor division (rounds toward negative infinity).",
          "`%` modulo (remainder of division).",
          "`**` exponent (`2**10` = 1024).",
          "Order of operations follows standard math (PEMDAS): `**` > unary `-` > `* / // %` > `+ -`. Use parentheses when in doubt.",
        ],
        examples: [
          {
            title: "All arithmetic operators",
            code: `print(10 + 3)     # 13
print(10 - 3)     # 7
print(10 * 3)     # 30
print(10 / 3)     # 3.333...
print(10 // 3)    # 3
print(10 % 3)     # 1
print(10 ** 3)    # 1000`,
            output: `13
7
30
3.3333333333333335
3
1
1000`,
          },
          {
            title: "Floor division with negatives",
            code: `print(-7 // 2)    # -4 (rounds toward negative infinity, not toward zero)
print(-7 % 2)     # 1`,
            output: `-4
1`,
          },
          {
            title: "Operator precedence",
            code: `print(2 + 3 * 4)        # 14, not 20
print((2 + 3) * 4)      # 20
print(2 ** 3 ** 2)      # 512  (right-associative: 2 ** (3**2))
print(-2 ** 2)          # -4   (unary minus is lower than **)`,
            output: `14
20
512
-4`,
          },
        ],
      },
      {
        id: "comparison-operators",
        title: "Comparison Operators",
        definition:
          "Compare two values and return a boolean (`True` or `False`).",
        details: [
          "`==` equal, `!=` not equal.",
          "`<`, `<=`, `>`, `>=` numeric/lexicographic comparison.",
          "Strings compare lexicographically (alphabetically by Unicode code point).",
          "Comparisons can be chained: `0 < x < 10` is `0 < x and x < 10`.",
          "Don't confuse `==` (value equality) with `is` (identity — same object in memory).",
        ],
        examples: [
          {
            title: "Basics",
            code: `print(5 == 5)       # True
print(5 != 5)       # False
print(5 < 10)       # True
print(5 >= 5)       # True

print("apple" < "banana")    # True (alphabetical)
print("Apple" < "apple")     # True (uppercase < lowercase in ASCII)`,
            output: `True
False
True
True
True
True`,
          },
          {
            title: "Chained comparison",
            code: `x = 7
print(0 < x < 10)         # True
print(0 < x < 5)          # False
print(1 <= x <= 7 <= 10)  # True`,
            output: `True
False
True`,
          },
          {
            title: "== vs is",
            code: `a = [1, 2, 3]
b = [1, 2, 3]
c = a

print(a == b)    # True — same contents
print(a is b)    # False — different objects
print(a is c)    # True — same object

print(None is None)   # always True — use 'is' for None`,
            output: `True
False
True
True`,
          },
        ],
      },
      {
        id: "logical-operators",
        title: "Logical Operators",
        definition:
          "Combine boolean expressions: `and`, `or`, `not`.",
        details: [
          "`and` returns the first falsy value, or the last value if all truthy.",
          "`or` returns the first truthy value, or the last value if all falsy.",
          "`not` flips truthiness.",
          "Short-circuit evaluation: `False and x` doesn't evaluate `x`; `True or x` doesn't evaluate `x`.",
          "Common idiom: `name = user_name or \"guest\"` — falls back when `user_name` is empty.",
        ],
        examples: [
          {
            title: "and / or / not with booleans",
            code: `print(True and False)
print(True or False)
print(not True)

print((5 > 3) and (10 > 7))
print((5 > 3) or (10 < 7))`,
            output: `False
True
False
True
True`,
          },
          {
            title: "Short-circuit with non-bool values",
            code: `# 'and' returns first falsy or last value
print(0 and 5)       # 0
print(2 and 5)       # 5

# 'or' returns first truthy or last value
print(0 or "hi")     # 'hi'
print("a" or "b")    # 'a'

# common default-fallback idiom
name = ""
display = name or "anonymous"
print(display)`,
            output: `0
5
hi
a
anonymous`,
          },
        ],
      },
      {
        id: "assignment-operators",
        title: "Assignment Operators",
        definition:
          "`=` assigns a value. The compound forms (`+=`, `-=`, `*=`, ...) update a variable in place.",
        details: [
          "`x += 5` is equivalent to `x = x + 5` (and similar for `-= *= /= //= %= **= &= |= ^= >>= <<=`).",
          "`x = y = z = 0` assigns 0 to all three.",
          "Unpacking: `a, b = 1, 2` splits the right-hand iterable.",
          "Walrus `:=` (Python 3.8+) assigns inside an expression.",
        ],
        examples: [
          {
            title: "Compound assignment",
            code: `x = 10
x += 5    # 15
x -= 3    # 12
x *= 2    # 24
x //= 5   # 4
x **= 2   # 16
print(x)`,
            output: `16`,
          },
          {
            title: "Tuple unpacking",
            code: `point = (3, 4)
x, y = point
print(x, y)

# unpack with star to grab the rest
first, *rest = [1, 2, 3, 4, 5]
print(first, rest)

*head, last = [1, 2, 3, 4, 5]
print(head, last)`,
            output: `3 4
1 [2, 3, 4, 5]
[1, 2, 3, 4] 5`,
          },
          {
            title: "Walrus operator",
            code: `numbers = [1, 2, 3, 4, 5]

# assign and use in one expression
if (n := len(numbers)) > 3:
    print(f"list has {n} items — too many")`,
            output: `list has 5 items — too many`,
          },
        ],
      },
      {
        id: "membership-identity",
        title: "Membership & Identity",
        definition:
          "`in` / `not in` test membership in a sequence. `is` / `is not` test object identity (same object in memory).",
        details: [
          "`x in container` returns True if `x` appears in the container.",
          "Works on strings (substring), lists, tuples, sets, and dict keys.",
          "`x is y` returns True only if both names refer to the exact same object.",
          "Use `is None` / `is not None` for None checks (never `== None`).",
        ],
        examples: [
          {
            title: "Membership",
            code: `print(3 in [1, 2, 3])
print("py" in "python")
print("z" not in "python")
print("name" in {"name": "Alice", "age": 30})    # checks keys`,
            output: `True
True
True
True`,
          },
          {
            title: "Identity vs equality",
            code: `a = [1, 2]
b = [1, 2]

print(a == b)    # True
print(a is b)    # False — different lists in memory

x = None
print(x is None)        # idiomatic
print(x is not None)`,
            output: `True
False
True
False`,
          },
        ],
      },
    ],
  },

  // ============================================================
  // 5. CONTROL FLOW
  // ============================================================
  {
    id: "control-flow",
    title: "Control Flow",
    emoji: "🔀",
    description: "Make decisions and repeat actions: if/elif/else, loops, match-case.",
    topics: [
      {
        id: "if-statements",
        title: "if / elif / else",
        definition:
          "Conditional statements run different blocks depending on whether a boolean expression is True.",
        details: [
          "Python uses indentation (4 spaces by convention) — no braces.",
          "Order: `if` (required), zero or more `elif`, optional `else`.",
          "Only one branch executes — the first whose condition is True.",
          "Conditions don't need parentheses, but you can add them for clarity.",
          "Ternary form: `value_if_true if condition else value_if_false`.",
        ],
        examples: [
          {
            title: "Basic if / elif / else",
            code: `score = 78

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
elif score >= 60:
    grade = "D"
else:
    grade = "F"

print(f"Score: {score}, Grade: {grade}")`,
            output: `Score: 78, Grade: C`,
          },
          {
            title: "Nested if",
            code: `age = 20
has_id = True

if age >= 18:
    if has_id:
        print("Welcome in")
    else:
        print("ID required")
else:
    print("Too young")`,
            output: `Welcome in`,
          },
          {
            title: "Ternary expression",
            code: `n = 7
parity = "even" if n % 2 == 0 else "odd"
print(parity)

# nested ternary (use sparingly — gets unreadable fast)
sign = "positive" if n > 0 else "zero" if n == 0 else "negative"
print(sign)`,
            output: `odd
positive`,
          },
        ],
      },
      {
        id: "for-loops",
        title: "for Loops",
        definition:
          "Iterate over the items of any iterable: a list, tuple, string, range, dict, file, generator, etc.",
        details: [
          "Syntax: `for item in iterable: ...`.",
          "`range(stop)` / `range(start, stop)` / `range(start, stop, step)` produces integers.",
          "`enumerate(seq)` yields `(index, value)` pairs — use it instead of manually tracking an index.",
          "`zip(a, b)` iterates two (or more) iterables in parallel; stops at the shortest.",
          "`for ... else` — the `else` block runs only if the loop completed without `break`.",
        ],
        examples: [
          {
            title: "Iterating over a list",
            code: `fruits = ["apple", "banana", "cherry"]

for fruit in fruits:
    print(fruit)`,
            output: `apple
banana
cherry`,
          },
          {
            title: "range()",
            code: `for i in range(5):
    print(i, end=" ")
print()

for i in range(2, 8):
    print(i, end=" ")
print()

for i in range(0, 20, 5):
    print(i, end=" ")
print()

for i in range(10, 0, -2):    # countdown
    print(i, end=" ")`,
            output: `0 1 2 3 4
2 3 4 5 6 7
0 5 10 15
10 8 6 4 2`,
          },
          {
            title: "enumerate and zip",
            code: `names = ["Alice", "Bob", "Charlie"]

for i, name in enumerate(names, start=1):
    print(f"{i}. {name}")

scores = [85, 92, 78]
for name, score in zip(names, scores):
    print(f"{name}: {score}")`,
            output: `1. Alice
2. Bob
3. Charlie
Alice: 85
Bob: 92
Charlie: 78`,
          },
          {
            title: "Looping over a dict",
            code: `prices = {"apple": 1.0, "banana": 0.5, "cherry": 3.0}

for key in prices:                 # iterates keys
    print(key)

for k, v in prices.items():
    print(f"{k} -> {v}")`,
            output: `apple
banana
cherry
apple -> 1.0
banana -> 0.5
cherry -> 3.0`,
          },
          {
            title: "for / else",
            code: `for n in [2, 4, 6, 8]:
    if n % 2 != 0:
        print("found odd:", n)
        break
else:
    print("all even — no break occurred")`,
            output: `all even — no break occurred`,
          },
        ],
      },
      {
        id: "while-loops",
        title: "while Loops",
        definition:
          "Repeat a block as long as a condition is True. Use when you don't know in advance how many iterations you need.",
        details: [
          "Syntax: `while condition: ...`.",
          "Make sure the condition can become False — otherwise infinite loop.",
          "Common pattern: read until a sentinel value, retry until success.",
          "Same `break` / `continue` / `else` semantics as `for`.",
        ],
        examples: [
          {
            title: "Counting up",
            code: `i = 0
while i < 5:
    print(i)
    i += 1`,
            output: `0
1
2
3
4`,
          },
          {
            title: "Loop until sentinel",
            code: `# imagine input() reads from the user
inputs = ["alice", "bob", "quit"]
i = 0
while True:
    name = inputs[i]
    if name == "quit":
        break
    print(f"hello {name}")
    i += 1`,
            output: `hello alice
hello bob`,
          },
          {
            title: "while / else",
            code: `n = 5
while n > 0:
    n -= 1
else:
    print("counted down to zero")`,
            output: `counted down to zero`,
          },
        ],
      },
      {
        id: "break-continue-pass",
        title: "break / continue / pass",
        definition:
          "Loop control statements: stop a loop, skip to the next iteration, or do nothing.",
        details: [
          "`break` exits the innermost loop immediately.",
          "`continue` skips the rest of the current iteration and jumps to the next.",
          "`pass` is a no-op — used as a placeholder where syntax requires a statement.",
        ],
        examples: [
          {
            title: "break",
            code: `for n in range(10):
    if n == 5:
        break
    print(n, end=" ")`,
            output: `0 1 2 3 4`,
          },
          {
            title: "continue",
            code: `for n in range(10):
    if n % 2 == 0:
        continue            # skip even numbers
    print(n, end=" ")`,
            output: `1 3 5 7 9`,
          },
          {
            title: "pass as a placeholder",
            code: `def todo():
    pass     # I'll implement this later

class Empty:
    pass

for x in [1, 2, 3]:
    pass     # do nothing — useful while sketching

print("OK")`,
            output: `OK`,
          },
        ],
      },
      {
        id: "match-case",
        title: "match / case (Pattern Matching)",
        definition:
          "Structural pattern matching (Python 3.10+). Like a switch on steroids — matches on shapes, not just values.",
        details: [
          "`match value:` then one or more `case pattern:` blocks.",
          "Patterns can be literals, variables (capture), tuples/lists (destructure), dict shapes, classes, or `_` (wildcard).",
          "Use `|` to combine patterns. Use `if` (a guard) for extra conditions.",
          "First matching case wins. `case _:` is the catch-all.",
        ],
        examples: [
          {
            title: "Match on literal values",
            code: `def http_status(code):
    match code:
        case 200:
            return "OK"
        case 404:
            return "Not Found"
        case 500 | 502 | 503:
            return "Server Error"
        case _:
            return "Unknown"

print(http_status(200))
print(http_status(503))
print(http_status(999))`,
            output: `OK
Server Error
Unknown`,
          },
          {
            title: "Destructuring",
            code: `def describe(point):
    match point:
        case (0, 0):
            return "origin"
        case (x, 0):
            return f"on x-axis at {x}"
        case (0, y):
            return f"on y-axis at {y}"
        case (x, y):
            return f"point at ({x}, {y})"

print(describe((0, 0)))
print(describe((5, 0)))
print(describe((3, 4)))`,
            output: `origin
on x-axis at 5
point at (3, 4)`,
          },
          {
            title: "Guards",
            code: `def classify(n):
    match n:
        case x if x < 0:
            return "negative"
        case 0:
            return "zero"
        case x if x < 10:
            return "small"
        case _:
            return "large"

for v in [-3, 0, 5, 100]:
    print(v, "->", classify(v))`,
            output: `-3 -> negative
0 -> zero
5 -> small
100 -> large`,
          },
        ],
      },
    ],
  },

  // ============================================================
  // 6. DATA STRUCTURES
  // ============================================================
  {
    id: "data-structures",
    title: "Data Structures",
    emoji: "🧱",
    description: "Lists, tuples, sets, and dictionaries — the workhorses of Python.",
    topics: [
      {
        id: "lists",
        title: "Lists",
        definition:
          "An ordered, mutable sequence of items (any types, can mix). Created with `[ ]` or `list()`.",
        details: [
          "Indexable, sliceable (like strings), but mutable — you can change items in place.",
          "Common methods: `append`, `extend`, `insert`, `remove`, `pop`, `clear`, `sort`, `reverse`, `index`, `count`, `copy`.",
          "`len(lst)` returns the length.",
          "Lists can hold any types — including other lists (nested).",
          "Concatenate with `+`, repeat with `*`.",
        ],
        examples: [
          {
            title: "Creating and accessing",
            code: `nums = [10, 20, 30, 40, 50]
print(nums[0])
print(nums[-1])
print(nums[1:4])
print(len(nums))

mixed = [1, "two", 3.0, [4, 5]]
print(mixed)`,
            output: `10
50
[20, 30, 40]
5
[1, 'two', 3.0, [4, 5]]`,
          },
          {
            title: "Modifying lists",
            code: `xs = [1, 2, 3]

xs.append(4)            # add to end
print(xs)

xs.insert(0, 0)         # insert at index 0
print(xs)

xs.extend([5, 6])       # append all from iterable
print(xs)

xs[1] = 99              # replace item
print(xs)

xs.remove(99)           # remove first occurrence of value
print(xs)

last = xs.pop()         # remove and return last
print(last, xs)`,
            output: `[1, 2, 3, 4]
[0, 1, 2, 3, 4]
[0, 1, 2, 3, 4, 5, 6]
[0, 99, 2, 3, 4, 5, 6]
[0, 2, 3, 4, 5, 6]
6 [0, 2, 3, 4, 5]`,
          },
          {
            title: "Sorting and reversing",
            code: `xs = [3, 1, 4, 1, 5, 9, 2, 6]

xs.sort()                  # in place, ascending
print(xs)

xs.sort(reverse=True)
print(xs)

xs.reverse()
print(xs)

# sorted() returns a NEW list, doesn't mutate
words = ["banana", "apple", "cherry"]
print(sorted(words))
print(sorted(words, key=len))    # by length`,
            output: `[1, 1, 2, 3, 4, 5, 6, 9]
[9, 6, 5, 4, 3, 2, 1, 1]
[1, 1, 2, 3, 4, 5, 6, 9]
['apple', 'banana', 'cherry']
['apple', 'banana', 'cherry']`,
          },
          {
            title: "List comprehensions",
            code: `# build a list with a single expression
squares = [x ** 2 for x in range(6)]
print(squares)

# with filter
evens = [x for x in range(10) if x % 2 == 0]
print(evens)

# transform + filter
words = ["hi", "hello", "hey", "howdy"]
caps = [w.upper() for w in words if len(w) > 2]
print(caps)

# nested
matrix = [[r * 3 + c for c in range(3)] for r in range(3)]
print(matrix)`,
            output: `[0, 1, 4, 9, 16, 25]
[0, 2, 4, 6, 8]
['HELLO', 'HEY', 'HOWDY']
[[0, 1, 2], [3, 4, 5], [6, 7, 8]]`,
          },
          {
            title: "Copying — careful with references",
            code: `a = [1, 2, 3]
b = a              # SAME list
b.append(4)
print(a)           # also changed!

c = a.copy()       # shallow copy
c.append(99)
print(a)           # unchanged
print(c)`,
            output: `[1, 2, 3, 4]
[1, 2, 3, 4]
[1, 2, 3, 4, 99]`,
          },
        ],
      },
      {
        id: "tuples",
        title: "Tuples",
        definition:
          "An ordered, immutable sequence. Created with `( )` or just commas. Use them for fixed collections, records, or as dict keys.",
        details: [
          "Immutable — once created, you can't add/remove/change items.",
          "Slightly faster and more memory-efficient than lists.",
          "Single-element tuple needs a trailing comma: `(5,)` — `(5)` is just an int.",
          "Often used for multiple-return values from functions.",
          "Tuples are hashable (if their items are) — can be dict keys / set members.",
        ],
        examples: [
          {
            title: "Creating tuples",
            code: `t = (1, 2, 3)
print(t)
print(t[0])
print(len(t))

# parens optional
point = 3, 4
print(point, type(point))

# single-element tuple
one = (5,)
not_a_tuple = (5)
print(type(one), type(not_a_tuple))`,
            output: `(1, 2, 3)
1
3
(3, 4) <class 'tuple'>
<class 'tuple'> <class 'int'>`,
          },
          {
            title: "Immutability",
            code: `t = (1, 2, 3)

# t[0] = 99       # would raise TypeError
# t.append(4)    # AttributeError — no append

# you can build a new tuple
t2 = t + (4, 5)
print(t2)`,
            output: `(1, 2, 3, 4, 5)`,
          },
          {
            title: "Returning multiple values",
            code: `def min_max(xs):
    return min(xs), max(xs)

lo, hi = min_max([3, 1, 4, 1, 5, 9, 2, 6])
print(lo, hi)`,
            output: `1 9`,
          },
        ],
      },
      {
        id: "sets",
        title: "Sets",
        definition:
          "An unordered collection of unique, hashable items. Created with `{ }` or `set()`. Empty set is `set()` — `{}` makes a dict.",
        details: [
          "No duplicates: `set([1,1,2,3])` is `{1, 2, 3}`.",
          "Unordered: no indexing, no slicing.",
          "Very fast membership tests (`in`) — O(1) average.",
          "Set operations: union `|`, intersection `&`, difference `-`, symmetric difference `^`.",
          "Methods: `add`, `remove` (KeyError if missing), `discard` (no error), `pop`, `clear`, `update`.",
        ],
        examples: [
          {
            title: "Creating and basic ops",
            code: `s = {1, 2, 3, 3, 2}
print(s)              # duplicates removed
print(len(s))
print(2 in s)

s.add(4)
s.discard(99)         # no error if missing
print(s)

# from a list — common dedup trick
unique = list(set([1, 1, 2, 2, 3]))
print(unique)`,
            output: `{1, 2, 3}
3
True
{1, 2, 3, 4}
[1, 2, 3]`,
          },
          {
            title: "Set algebra",
            code: `a = {1, 2, 3, 4}
b = {3, 4, 5, 6}

print(a | b)      # union
print(a & b)      # intersection
print(a - b)      # difference (in a but not b)
print(a ^ b)      # symmetric difference (xor)`,
            output: `{1, 2, 3, 4, 5, 6}
{3, 4}
{1, 2}
{1, 2, 5, 6}`,
          },
          {
            title: "Set comprehension",
            code: `letters = {c for c in "mississippi"}
print(letters)`,
            output: `{'m', 'i', 's', 'p'}`,
          },
        ],
      },
      {
        id: "dictionaries",
        title: "Dictionaries",
        definition:
          "An ordered mapping of unique keys to values. Created with `{ key: value }` or `dict()`. The most-used data structure in Python besides lists.",
        details: [
          "Keys must be hashable (strings, numbers, tuples — not lists/dicts).",
          "Values can be anything.",
          "Insertion order is preserved (Python 3.7+).",
          "Lookup, insert, update, delete are O(1) average.",
          "Common methods: `get`, `keys`, `values`, `items`, `pop`, `update`, `setdefault`.",
        ],
        examples: [
          {
            title: "Creating and accessing",
            code: `user = {"name": "Alice", "age": 30, "email": "a@x.com"}

print(user["name"])
print(user.get("age"))
print(user.get("phone"))            # None — no error
print(user.get("phone", "N/A"))     # default fallback`,
            output: `Alice
30
None
N/A`,
          },
          {
            title: "Adding, updating, removing",
            code: `d = {"a": 1, "b": 2}

d["c"] = 3            # add
d["a"] = 99           # update
print(d)

del d["b"]            # remove
print(d)

val = d.pop("c")
print(val, d)

d.update({"x": 10, "y": 20})
print(d)`,
            output: `{'a': 99, 'b': 2, 'c': 3}
{'a': 99, 'c': 3}
3 {'a': 99}
{'a': 99, 'x': 10, 'y': 20}`,
          },
          {
            title: "Iterating",
            code: `prices = {"apple": 1.0, "banana": 0.5, "cherry": 3.0}

for key in prices:
    print(key)

for key, value in prices.items():
    print(f"{key}: \${value}")

print(list(prices.keys()))
print(list(prices.values()))`,
            output: `apple
banana
cherry
apple: $1.0
banana: $0.5
cherry: $3.0
['apple', 'banana', 'cherry']
[1.0, 0.5, 3.0]`,
          },
          {
            title: "Dict comprehension",
            code: `squares = {n: n ** 2 for n in range(6)}
print(squares)

# invert a dict
prices = {"apple": 1.0, "banana": 0.5}
inverted = {v: k for k, v in prices.items()}
print(inverted)`,
            output: `{0: 0, 1: 1, 2: 4, 3: 9, 4: 16, 5: 25}
{1.0: 'apple', 0.5: 'banana'}`,
          },
          {
            title: "Nested dict",
            code: `users = {
    "alice": {"age": 30, "city": "NYC"},
    "bob":   {"age": 25, "city": "LA"},
}

print(users["alice"]["city"])

for name, info in users.items():
    print(f"{name} ({info['age']}) lives in {info['city']}")`,
            output: `NYC
alice (30) lives in NYC
bob (25) lives in LA`,
          },
        ],
      },
    ],
  },

  // ============================================================
  // 7. FUNCTIONS
  // ============================================================
  {
    id: "functions",
    title: "Functions",
    emoji: "🧩",
    description: "Reusable blocks of code: parameters, return values, scope, lambdas, decorators.",
    topics: [
      {
        id: "defining-functions",
        title: "Defining Functions",
        definition:
          "Use `def name(params):` to define a function. Use `return value` to send a result back. A function with no `return` returns `None`.",
        details: [
          "Indented body executes when the function is called.",
          "Parameters are local variables that receive the arguments.",
          "Return any object — single value, tuple (acts like multiple return), or `None`.",
          "Document with a docstring (triple-quoted string as the first statement).",
          "Functions are first-class: assign them to variables, pass them as arguments.",
        ],
        examples: [
          {
            title: "Basic function",
            code: `def greet(name):
    return f"Hello, {name}!"

msg = greet("Alice")
print(msg)`,
            output: `Hello, Alice!`,
          },
          {
            title: "Multiple return values",
            code: `def divmod_pair(a, b):
    """Return quotient and remainder."""
    return a // b, a % b

q, r = divmod_pair(17, 5)
print(q, r)
print(divmod_pair.__doc__)`,
            output: `3 2
Return quotient and remainder.`,
          },
          {
            title: "No return = None",
            code: `def shout(msg):
    print(msg.upper())

result = shout("hello")
print(result)        # None`,
            output: `HELLO
None`,
          },
          {
            title: "Functions as values",
            code: `def square(x):
    return x ** 2

f = square
print(f(5))

def apply(fn, x):
    return fn(x)

print(apply(square, 7))`,
            output: `25
49`,
          },
        ],
      },
      {
        id: "function-arguments",
        title: "Arguments & Parameters",
        definition:
          "Parameters can have default values, be passed positionally or by keyword, and accept variable numbers of args.",
        details: [
          "Positional: `f(1, 2)` — passed by position.",
          "Keyword: `f(a=1, b=2)` — passed by name (order doesn't matter).",
          "Default values: `def f(x=10):` — used when caller omits the arg.",
          "`*args` collects extra positional args into a tuple.",
          "`**kwargs` collects extra keyword args into a dict.",
          "`/` and `*` in the signature mark positional-only and keyword-only boundaries.",
          "Don't use a mutable default (like `[]`) — it's shared across calls.",
        ],
        examples: [
          {
            title: "Defaults and keyword args",
            code: `def greet(name, greeting="Hello", punct="!"):
    return f"{greeting}, {name}{punct}"

print(greet("Alice"))
print(greet("Bob", "Hi"))
print(greet("Charlie", punct="."))
print(greet(name="Dave", punct="?", greeting="Hey"))`,
            output: `Hello, Alice!
Hi, Bob!
Hello, Charlie.
Hey, Dave?`,
          },
          {
            title: "*args — variable positional",
            code: `def total(*nums):
    return sum(nums)

print(total(1, 2, 3))
print(total(1, 2, 3, 4, 5))

# unpack a list into args
xs = [10, 20, 30]
print(total(*xs))`,
            output: `6
15
60`,
          },
          {
            title: "**kwargs — variable keyword",
            code: `def show(**info):
    for k, v in info.items():
        print(f"{k}: {v}")

show(name="Alice", age=30, city="NYC")

# unpack a dict into kwargs
data = {"name": "Bob", "age": 25}
show(**data)`,
            output: `name: Alice
age: 30
city: NYC
name: Bob
age: 25`,
          },
          {
            title: "Combining everything",
            code: `def report(title, *items, sep=", ", **meta):
    print(f"[{title}] " + sep.join(items))
    for k, v in meta.items():
        print(f"  {k}={v}")

report("FRUITS", "apple", "banana", "cherry",
       sep=" | ", source="market", date="2026-04-26")`,
            output: `[FRUITS] apple | banana | cherry
  source=market
  date=2026-04-26`,
          },
          {
            title: "Mutable default — the gotcha",
            code: `# WRONG — list is created once, shared across calls
def buggy(item, lst=[]):
    lst.append(item)
    return lst

print(buggy(1))
print(buggy(2))     # 1 leaks in!

# RIGHT — use None as sentinel
def fixed(item, lst=None):
    if lst is None:
        lst = []
    lst.append(item)
    return lst

print(fixed(1))
print(fixed(2))`,
            output: `[1]
[1, 2]
[1]
[2]`,
          },
        ],
      },
      {
        id: "scope",
        title: "Scope (LEGB)",
        definition:
          "Python looks up names in this order: Local → Enclosing → Global → Built-in. Assignment in a function creates a local name unless declared `global` or `nonlocal`.",
        details: [
          "L — names assigned inside the current function.",
          "E — enclosing function's scope (for nested functions).",
          "G — top-level module scope.",
          "B — built-ins (`len`, `print`, `range`, ...).",
          "`global x` lets a function rebind a module-level name.",
          "`nonlocal x` rebinds a name in the enclosing function (not module).",
        ],
        examples: [
          {
            title: "Reading vs writing",
            code: `x = 10              # global

def read():
    print(x)        # reads global -> OK

def write():
    x = 99          # creates a LOCAL x — global unchanged
    print("inside:", x)

read()
write()
print("outside:", x)`,
            output: `10
inside: 99
outside: 10`,
          },
          {
            title: "global keyword",
            code: `count = 0

def increment():
    global count
    count += 1

increment()
increment()
increment()
print(count)`,
            output: `3`,
          },
          {
            title: "nonlocal in a closure",
            code: `def make_counter():
    n = 0
    def step():
        nonlocal n
        n += 1
        return n
    return step

c = make_counter()
print(c())
print(c())
print(c())`,
            output: `1
2
3`,
          },
        ],
      },
      {
        id: "lambda",
        title: "Lambda Functions",
        definition:
          "An anonymous, single-expression function. Syntax: `lambda params: expression`. Useful as a quick callback.",
        details: [
          "Limited to a single expression — no statements, no `return` keyword.",
          "Common with `sorted()`, `map()`, `filter()`, `min()`, `max()`.",
          "If you need multiple lines or a name worth reusing, write a real `def`.",
        ],
        examples: [
          {
            title: "Quick anonymous function",
            code: `square = lambda x: x ** 2
print(square(5))

add = lambda a, b: a + b
print(add(3, 4))`,
            output: `25
7`,
          },
          {
            title: "With sorted()",
            code: `users = [("alice", 30), ("bob", 25), ("charlie", 28)]

# sort by age
print(sorted(users, key=lambda u: u[1]))

# sort by name length
words = ["banana", "kiwi", "apple"]
print(sorted(words, key=lambda w: len(w)))`,
            output: `[('bob', 25), ('charlie', 28), ('alice', 30)]
['kiwi', 'apple', 'banana']`,
          },
          {
            title: "map and filter",
            code: `nums = [1, 2, 3, 4, 5]

squared = list(map(lambda x: x ** 2, nums))
print(squared)

evens = list(filter(lambda x: x % 2 == 0, nums))
print(evens)

# usually a list comprehension reads better
print([x ** 2 for x in nums])
print([x for x in nums if x % 2 == 0])`,
            output: `[1, 4, 9, 16, 25]
[2, 4]
[1, 4, 9, 16, 25]
[2, 4]`,
          },
        ],
      },
      {
        id: "decorators",
        title: "Decorators",
        definition:
          "A decorator is a function that wraps another function to extend its behavior. Apply with `@decorator` above a `def`.",
        details: [
          "A decorator takes a function and returns a (usually wrapped) function.",
          "Common uses: logging, timing, caching, access control, registration.",
          "Use `functools.wraps` inside the wrapper to preserve the original function's name and docstring.",
          "`@decorator` is just sugar for `func = decorator(func)`.",
        ],
        examples: [
          {
            title: "Simple decorator",
            code: `def shout(fn):
    def wrapper(*args, **kwargs):
        result = fn(*args, **kwargs)
        return result.upper()
    return wrapper

@shout
def greet(name):
    return f"hello, {name}"

print(greet("alice"))`,
            output: `HELLO, ALICE`,
          },
          {
            title: "Timing decorator",
            code: `import time
from functools import wraps

def timed(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        start = time.time()
        result = fn(*args, **kwargs)
        elapsed = time.time() - start
        print(f"{fn.__name__} took {elapsed:.4f}s")
        return result
    return wrapper

@timed
def slow_sum(n):
    return sum(range(n))

print(slow_sum(1_000_000))`,
            output: `slow_sum took 0.0234s
499999500000`,
          },
          {
            title: "Built-in decorators",
            code: `from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(50))     # fast thanks to caching`,
            output: `12586269025`,
          },
        ],
      },
    ],
  },

  // ============================================================
  // 8. OBJECT-ORIENTED PROGRAMMING
  // ============================================================
  {
    id: "oop",
    title: "Object-Oriented Programming",
    emoji: "🏗️",
    description: "Classes, instances, inheritance, encapsulation, polymorphism, magic methods.",
    topics: [
      {
        id: "classes-objects",
        title: "Classes & Objects",
        definition:
          "A class is a blueprint for creating objects (instances). It bundles state (attributes) and behavior (methods).",
        details: [
          "Define with `class Name:`. Convention: `PascalCase`.",
          "`__init__(self, ...)` is the constructor — called when you create an instance.",
          "`self` is the instance — first parameter of every instance method.",
          "Instance attributes are set on `self`; class attributes are defined in the class body.",
          "Create instances by calling the class: `obj = MyClass(args)`.",
        ],
        examples: [
          {
            title: "Defining a class",
            code: `class Dog:
    species = "Canis familiaris"        # class attribute (shared)

    def __init__(self, name, age):
        self.name = name                # instance attributes
        self.age = age

    def bark(self):
        return f"{self.name} says woof!"

d = Dog("Rex", 4)
print(d.name, d.age)
print(d.bark())
print(d.species)`,
            output: `Rex 4
Rex says woof!
Canis familiaris`,
          },
          {
            title: "Class vs instance attributes",
            code: `class Counter:
    count = 0       # class attribute

    def __init__(self):
        Counter.count += 1
        self.id = Counter.count

a = Counter()
b = Counter()
c = Counter()
print(a.id, b.id, c.id)
print(Counter.count)`,
            output: `1 2 3
3`,
          },
        ],
      },
      {
        id: "methods",
        title: "Instance, Class & Static Methods",
        definition:
          "Three kinds of methods: instance methods (default, take `self`), class methods (`@classmethod`, take `cls`), and static methods (`@staticmethod`, take neither).",
        details: [
          "Instance method: operates on a specific instance.",
          "Class method: operates on the class itself — useful for alternative constructors.",
          "Static method: a function that lives in the class namespace but doesn't touch instance/class state.",
        ],
        examples: [
          {
            title: "All three method types",
            code: `class Pizza:
    def __init__(self, toppings):
        self.toppings = toppings

    def describe(self):                          # instance method
        return f"Pizza with {', '.join(self.toppings)}"

    @classmethod
    def margherita(cls):                         # alt constructor
        return cls(["mozzarella", "tomato", "basil"])

    @staticmethod
    def is_vegetarian(toppings):                 # plain helper
        return "pepperoni" not in toppings

p = Pizza.margherita()
print(p.describe())
print(Pizza.is_vegetarian(p.toppings))`,
            output: `Pizza with mozzarella, tomato, basil
True`,
          },
        ],
      },
      {
        id: "inheritance",
        title: "Inheritance",
        definition:
          "A class can inherit attributes and methods from a parent class. Use `class Child(Parent):` and `super()` to call the parent's version.",
        details: [
          "Single inheritance is most common. Multiple inheritance exists but use sparingly.",
          "`super().__init__(...)` runs the parent constructor.",
          "Override any method by redefining it in the child.",
          "`isinstance(obj, Parent)` returns True for instances of any subclass too.",
        ],
        examples: [
          {
            title: "Subclass and override",
            code: `class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "some sound"

class Dog(Animal):
    def speak(self):
        return "Woof!"

class Cat(Animal):
    def speak(self):
        return "Meow"

for a in [Dog("Rex"), Cat("Whiskers"), Animal("Thing")]:
    print(f"{a.name}: {a.speak()}")`,
            output: `Rex: Woof!
Whiskers: Meow
Thing: some sound`,
          },
          {
            title: "Extending the parent constructor",
            code: `class Vehicle:
    def __init__(self, wheels):
        self.wheels = wheels

class Car(Vehicle):
    def __init__(self, model):
        super().__init__(wheels=4)
        self.model = model

c = Car("Tesla")
print(c.model, c.wheels)
print(isinstance(c, Vehicle))`,
            output: `Tesla 4
True`,
          },
        ],
      },
      {
        id: "encapsulation",
        title: "Encapsulation",
        definition:
          "A convention for hiding internal state behind a public interface. Python doesn't enforce it — it uses naming conventions.",
        details: [
          "`_name` (single underscore) — convention for 'protected' / internal use.",
          "`__name` (double underscore) — name-mangled to `_ClassName__name` to avoid subclass clashes.",
          "Use `@property` to expose a read-only computed attribute.",
          "Use `@x.setter` to add a setter (with validation).",
        ],
        examples: [
          {
            title: "Properties with validation",
            code: `class Account:
    def __init__(self, balance):
        self._balance = balance

    @property
    def balance(self):
        return self._balance

    @balance.setter
    def balance(self, value):
        if value < 0:
            raise ValueError("balance can't be negative")
        self._balance = value

a = Account(100)
print(a.balance)
a.balance = 250
print(a.balance)
# a.balance = -50    # ValueError`,
            output: `100
250`,
          },
        ],
      },
      {
        id: "polymorphism",
        title: "Polymorphism & Duck Typing",
        definition:
          "The same operation can work on different types — Python cares about behavior (does it have the method?), not the type. 'If it walks like a duck and quacks like a duck...'",
        details: [
          "Different classes can implement the same method name with different behavior.",
          "Functions that accept 'any object with these methods' are polymorphic.",
          "Built-in operators dispatch to dunder methods (`+` -> `__add__`, `len()` -> `__len__`, etc.).",
        ],
        examples: [
          {
            title: "Same method, different classes",
            code: `class Square:
    def __init__(self, side):
        self.side = side
    def area(self):
        return self.side ** 2

class Circle:
    def __init__(self, r):
        self.r = r
    def area(self):
        return 3.14159 * self.r ** 2

shapes = [Square(4), Circle(3), Square(2)]
for s in shapes:
    print(s.area())`,
            output: `16
28.27431
4`,
          },
        ],
      },
      {
        id: "magic-methods",
        title: "Magic / Dunder Methods",
        definition:
          "Special `__name__` methods that hook into Python's syntax — they let your objects support `+`, `len()`, `print()`, indexing, comparison, iteration, and more.",
        details: [
          "`__init__` — constructor.",
          "`__str__` — what `str(obj)` and `print(obj)` show (user-friendly).",
          "`__repr__` — what `repr(obj)` shows (developer-friendly, ideally unambiguous).",
          "`__len__` — supports `len(obj)`.",
          "`__getitem__` / `__setitem__` — supports `obj[i]`.",
          "`__eq__`, `__lt__`, ... — comparison.",
          "`__add__`, `__mul__`, ... — arithmetic operators.",
          "`__iter__`, `__next__` — make the object iterable.",
        ],
        examples: [
          {
            title: "__str__ and __repr__",
            code: `class Point:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __repr__(self):
        return f"Point({self.x}, {self.y})"

    def __str__(self):
        return f"({self.x}, {self.y})"

p = Point(3, 4)
print(p)            # uses __str__
print(repr(p))      # uses __repr__
print([p])          # lists use __repr__ for items`,
            output: `(3, 4)
Point(3, 4)
[Point(3, 4)]`,
          },
          {
            title: "Operator overloading",
            code: `class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)
    def __mul__(self, scalar):
        return Vector(self.x * scalar, self.y * scalar)
    def __eq__(self, other):
        return self.x == other.x and self.y == other.y
    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

a = Vector(1, 2)
b = Vector(3, 4)
print(a + b)
print(a * 3)
print(a == Vector(1, 2))`,
            output: `Vector(4, 6)
Vector(3, 6)
True`,
          },
          {
            title: "Container protocol",
            code: `class Deck:
    def __init__(self, cards):
        self.cards = cards
    def __len__(self):
        return len(self.cards)
    def __getitem__(self, i):
        return self.cards[i]

d = Deck(["A", "K", "Q", "J"])
print(len(d))
print(d[0])
print(d[-1])
for c in d:           # iteration works because of __getitem__
    print(c, end=" ")`,
            output: `4
A
J
A K Q J `,
          },
        ],
      },
    ],
  },

  // ============================================================
  // 9. MODULES, FILES, EXCEPTIONS
  // ============================================================
  {
    id: "modules-files-exceptions",
    title: "Modules, Files & Exceptions",
    emoji: "📁",
    description: "Reusing code across files, reading and writing data, handling errors gracefully.",
    topics: [
      {
        id: "modules",
        title: "Modules & Imports",
        definition:
          "A module is just a `.py` file. Use `import` to bring its code into another file.",
        details: [
          "`import math` — access as `math.sqrt(2)`.",
          "`from math import sqrt, pi` — use `sqrt(2)`, `pi` directly.",
          "`from math import *` — import everything (avoid in production code).",
          "`import numpy as np` — alias for shorter access.",
          "Python's standard library is huge: `os`, `sys`, `json`, `csv`, `datetime`, `random`, `collections`, `pathlib`, `re`, ...",
          "Install third-party packages with `pip install <name>`. Index at pypi.org.",
        ],
        examples: [
          {
            title: "Standard library tour",
            code: `import math
import random
import datetime as dt

print(math.sqrt(2))
print(random.randint(1, 6))         # dice roll
print(dt.date.today())`,
            output: `1.4142135623730951
4
2026-04-26`,
          },
          {
            title: "Selective and aliased imports",
            code: `from math import pi, sin, cos
from collections import Counter

print(pi)
print(sin(pi / 2))

votes = ["yes", "no", "yes", "yes", "no"]
print(Counter(votes))`,
            output: `3.141592653589793
1.0
Counter({'yes': 3, 'no': 2})`,
          },
          {
            title: "Your own module",
            code: `# file: mymath.py
def add(a, b):
    return a + b

PI = 3.14159

# file: main.py
import mymath
print(mymath.add(2, 3))
print(mymath.PI)

from mymath import add
print(add(10, 20))`,
            output: `5
3.14159
30`,
          },
        ],
      },
      {
        id: "file-handling",
        title: "File Handling",
        definition:
          "Read and write files using `open()`. Always use a `with` block so the file is closed even if an error occurs.",
        details: [
          "Modes: `'r'` read (default), `'w'` write (truncates), `'a'` append, `'x'` create-exclusive, `'b'` binary, `'+'` read+write.",
          "Text mode is default — files are decoded using UTF-8 (specify with `encoding=`).",
          "Use a `with` statement: `with open(path) as f:` — auto-closes the file.",
          "`f.read()` whole file, `f.readline()` one line, `f.readlines()` list of lines, or iterate over `f`.",
          "For JSON / CSV use the `json` and `csv` modules.",
          "`pathlib.Path` is the modern way to handle paths.",
        ],
        examples: [
          {
            title: "Writing and reading text",
            code: `# write
with open("notes.txt", "w") as f:
    f.write("line 1\\n")
    f.write("line 2\\n")

# read whole file
with open("notes.txt") as f:
    print(f.read())

# read line by line — memory friendly for big files
with open("notes.txt") as f:
    for line in f:
        print("->", line.rstrip())`,
            output: `line 1
line 2

-> line 1
-> line 2`,
          },
          {
            title: "Append mode",
            code: `with open("log.txt", "a") as f:
    f.write("event happened\\n")
    f.write("another event\\n")

with open("log.txt") as f:
    print(f.read())`,
            output: `event happened
another event`,
          },
          {
            title: "JSON",
            code: `import json

data = {"name": "Alice", "scores": [85, 92, 78]}

# write
with open("data.json", "w") as f:
    json.dump(data, f, indent=2)

# read
with open("data.json") as f:
    loaded = json.load(f)

print(loaded)
print(loaded["scores"])`,
            output: `{'name': 'Alice', 'scores': [85, 92, 78]}
[85, 92, 78]`,
          },
          {
            title: "CSV",
            code: `import csv

# write
with open("people.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["name", "age"])
    writer.writerow(["Alice", 30])
    writer.writerow(["Bob", 25])

# read as list of rows
with open("people.csv") as f:
    for row in csv.reader(f):
        print(row)

# read as dicts
with open("people.csv") as f:
    for row in csv.DictReader(f):
        print(row)`,
            output: `['name', 'age']
['Alice', '30']
['Bob', '25']
{'name': 'Alice', 'age': '30'}
{'name': 'Bob', 'age': '25'}`,
          },
          {
            title: "pathlib",
            code: `from pathlib import Path

p = Path("notes.txt")
print(p.exists())
print(p.suffix)
print(p.stem)
print(p.absolute())

# read whole file in one line
text = Path("notes.txt").read_text()
print(text)`,
            output: `True
.txt
notes
/abs/path/to/notes.txt
line 1
line 2`,
          },
        ],
      },
      {
        id: "exceptions",
        title: "Exceptions (try / except)",
        definition:
          "When something goes wrong Python raises an exception. Catch it with `try / except` to recover or report.",
        details: [
          "`try:` block runs; if an exception fires, jump to a matching `except`.",
          "Catch specific exceptions, not bare `except:` — that hides bugs.",
          "Multiple excepts can chain. `else:` runs if no exception. `finally:` always runs.",
          "Raise your own with `raise ExceptionType('msg')`. Define custom exceptions by subclassing `Exception`.",
          "Common builtin exceptions: `ValueError`, `TypeError`, `KeyError`, `IndexError`, `FileNotFoundError`, `ZeroDivisionError`.",
        ],
        examples: [
          {
            title: "Basic try / except",
            code: `try:
    n = int("hello")
except ValueError as e:
    print(f"could not parse: {e}")

try:
    print(10 / 0)
except ZeroDivisionError:
    print("can't divide by zero")`,
            output: `could not parse: invalid literal for int() with base 10: 'hello'
can't divide by zero`,
          },
          {
            title: "Multiple excepts, else, finally",
            code: `def safe_divide(a, b):
    try:
        result = a / b
    except ZeroDivisionError:
        print("divide by zero")
        return None
    except TypeError:
        print("non-numeric input")
        return None
    else:
        print(f"got {result}")
        return result
    finally:
        print("done")

safe_divide(10, 2)
safe_divide(10, 0)`,
            output: `got 5.0
done
divide by zero
done`,
          },
          {
            title: "Raising your own",
            code: `def withdraw(balance, amount):
    if amount > balance:
        raise ValueError(f"insufficient funds: {balance} < {amount}")
    return balance - amount

try:
    withdraw(100, 200)
except ValueError as e:
    print("error:", e)`,
            output: `error: insufficient funds: 100 < 200`,
          },
          {
            title: "Custom exception",
            code: `class TooHotError(Exception):
    pass

def check(temp):
    if temp > 100:
        raise TooHotError(f"{temp}°C is way too hot")
    return "ok"

try:
    check(150)
except TooHotError as e:
    print("caught:", e)`,
            output: `caught: 150°C is way too hot`,
          },
        ],
      },
    ],
  },

  // ============================================================
  // 10. NUMPY
  // ============================================================
  {
    id: "numpy",
    title: "NumPy",
    emoji: "🔢",
    description: "Fast n-dimensional arrays, vectorized math, linear algebra — the foundation of scientific Python.",
    topics: [
      {
        id: "numpy-intro",
        title: "Why NumPy?",
        definition:
          "NumPy provides `ndarray`, a fast n-dimensional array type, plus a huge library of vectorized math operations. It's faster, more memory-efficient, and more expressive than Python lists for numeric work.",
        details: [
          "Install: `pip install numpy`. Conventional alias: `import numpy as np`.",
          "Arrays are homogeneous (one dtype) and densely packed in memory — much faster than lists.",
          "Operations are vectorized: `arr * 2` multiplies every element with no Python-level loop.",
          "Underpins pandas, scikit-learn, PyTorch, TensorFlow — basically everything.",
        ],
        examples: [
          {
            title: "List vs array",
            code: `import numpy as np

# Python list
xs = [1, 2, 3, 4]
print([x * 2 for x in xs])

# NumPy array — vectorized, no loop
arr = np.array([1, 2, 3, 4])
print(arr * 2)
print(arr + 100)`,
            output: `[2, 4, 6, 8]
[2 4 6 8]
[101 102 103 104]`,
          },
          {
            title: "Speed comparison",
            code: `import numpy as np
import time

n = 1_000_000
xs = list(range(n))
arr = np.arange(n)

t = time.time()
sum_list = sum(x * x for x in xs)
print(f"list:  {time.time() - t:.4f}s")

t = time.time()
sum_arr = (arr * arr).sum()
print(f"numpy: {time.time() - t:.4f}s")`,
            output: `list:  0.0832s
numpy: 0.0021s`,
          },
        ],
      },
      {
        id: "numpy-arrays",
        title: "Creating Arrays",
        definition:
          "Build arrays from Python lists, or with helpers like `zeros`, `ones`, `arange`, `linspace`, and the `random` module.",
        details: [
          "`np.array([...])` from a list / nested list.",
          "`np.zeros(shape)`, `np.ones(shape)`, `np.full(shape, val)` — pre-filled.",
          "`np.arange(start, stop, step)` — like `range()` but for floats too.",
          "`np.linspace(start, stop, num)` — `num` evenly-spaced values, endpoint inclusive.",
          "`np.eye(n)` — identity matrix.",
          "`np.random.rand`, `np.random.randn`, `np.random.randint` — random arrays.",
          "Shape is a tuple: `(rows, cols)` for 2D, `(d0, d1, d2)` for 3D, etc.",
        ],
        examples: [
          {
            title: "From lists",
            code: `import numpy as np

a = np.array([1, 2, 3])
b = np.array([[1, 2, 3], [4, 5, 6]])

print(a)
print(b)
print(b.shape)
print(b.ndim)
print(b.dtype)`,
            output: `[1 2 3]
[[1 2 3]
 [4 5 6]]
(2, 3)
2
int64`,
          },
          {
            title: "Filled arrays",
            code: `import numpy as np

print(np.zeros((2, 3)))
print(np.ones((3,), dtype=int))
print(np.full((2, 2), 7))
print(np.eye(3))`,
            output: `[[0. 0. 0.]
 [0. 0. 0.]]
[1 1 1]
[[7 7]
 [7 7]]
[[1. 0. 0.]
 [0. 1. 0.]
 [0. 0. 1.]]`,
          },
          {
            title: "Ranges",
            code: `import numpy as np

print(np.arange(10))
print(np.arange(0, 1, 0.2))
print(np.linspace(0, 1, 5))         # 5 evenly spaced, endpoints included
print(np.linspace(0, 10, 11))`,
            output: `[0 1 2 3 4 5 6 7 8 9]
[0.  0.2 0.4 0.6 0.8]
[0.   0.25 0.5  0.75 1.  ]
[ 0.  1.  2.  3.  4.  5.  6.  7.  8.  9. 10.]`,
          },
          {
            title: "Random arrays",
            code: `import numpy as np

np.random.seed(42)              # reproducible

print(np.random.rand(3))                    # uniform [0, 1)
print(np.random.randn(3))                   # standard normal
print(np.random.randint(0, 100, size=5))    # ints in [0, 100)
print(np.random.choice(["red", "blue"], 4))`,
            output: `[0.37454012 0.95071431 0.73199394]
[ 0.49671415 -0.1382643   0.64768854]
[51 92 14 71 60]
['red' 'blue' 'red' 'red']`,
          },
        ],
      },
      {
        id: "numpy-attributes-dtypes",
        title: "Attributes & dtypes",
        definition:
          "Every array has a shape, ndim, size, and dtype. The dtype controls element size and what values are valid.",
        details: [
          "`shape` — tuple of dimension sizes.",
          "`ndim` — number of dimensions.",
          "`size` — total elements.",
          "`dtype` — element type (`int32`, `int64`, `float32`, `float64`, `bool`, `<U10` string, etc.).",
          "`astype()` returns a new array with a different dtype.",
        ],
        examples: [
          {
            title: "Inspecting arrays",
            code: `import numpy as np

a = np.array([[1, 2, 3], [4, 5, 6]], dtype=np.float32)

print(a.shape)
print(a.ndim)
print(a.size)
print(a.dtype)
print(a.itemsize)         # bytes per element
print(a.nbytes)`,
            output: `(2, 3)
2
6
float32
4
24`,
          },
          {
            title: "Casting with astype",
            code: `import numpy as np

a = np.array([1.5, 2.7, 3.9])
print(a.astype(int))           # truncates
print(a.astype(np.int8))

b = np.array([0, 1, 2, 0])
print(b.astype(bool))`,
            output: `[1 2 3]
[1 2 3]
[False  True  True False]`,
          },
        ],
      },
      {
        id: "numpy-indexing",
        title: "Indexing & Slicing",
        definition:
          "Index arrays like Python lists, but multi-dimensional. Supports basic slicing, boolean masks, and fancy (integer-array) indexing.",
        details: [
          "1D works just like a list: `a[i]`, `a[start:stop:step]`.",
          "2D: `a[row, col]` (preferred over `a[row][col]`). Use `:` to mean 'all'.",
          "Boolean mask: `a[a > 5]` — selects elements where mask is True.",
          "Fancy indexing: `a[[0, 2, 4]]` — picks specific indices, in order.",
          "Slices return VIEWS (changes affect the original). Fancy / boolean indexing returns COPIES.",
        ],
        examples: [
          {
            title: "Basic 1D and 2D indexing",
            code: `import numpy as np

a = np.arange(10)
print(a[3])
print(a[2:5])
print(a[::2])

m = np.array([[1, 2, 3],
              [4, 5, 6],
              [7, 8, 9]])

print(m[0, 0])
print(m[2, 1])
print(m[1])           # whole row
print(m[:, 0])        # whole column
print(m[0:2, 1:3])    # sub-block`,
            output: `3
[2 3 4]
[0 2 4 6 8]
1
8
[4 5 6]
[1 4 7]
[[2 3]
 [5 6]]`,
          },
          {
            title: "Boolean indexing",
            code: `import numpy as np

a = np.array([1, 5, 2, 8, 3, 9, 4])

mask = a > 4
print(mask)
print(a[mask])
print(a[a > 4])           # same thing inline
print(a[(a > 2) & (a < 8)])    # combine with & and |`,
            output: `[False  True False  True False  True False]
[5 8 9]
[5 8 9]
[5 3 4]`,
          },
          {
            title: "Fancy indexing",
            code: `import numpy as np

a = np.array([10, 20, 30, 40, 50])
print(a[[0, 2, 4]])
print(a[[4, 4, 0, 2]])

m = np.arange(12).reshape(3, 4)
print(m)
print(m[[0, 2], [1, 3]])       # picks (0,1) and (2,3) -> [1, 11]`,
            output: `[10 30 50]
[50 50 10 30]
[[ 0  1  2  3]
 [ 4  5  6  7]
 [ 8  9 10 11]]
[ 1 11]`,
          },
          {
            title: "Modifying with indexing",
            code: `import numpy as np

a = np.arange(10)
a[a % 2 == 0] = -1        # set evens to -1
print(a)

m = np.zeros((3, 3))
m[1, :] = 5               # set row 1
m[:, 2] = 9               # set col 2
print(m)`,
            output: `[-1  1 -1  3 -1  5 -1  7 -1  9]
[[0. 0. 9.]
 [5. 5. 9.]
 [0. 0. 9.]]`,
          },
        ],
      },
      {
        id: "numpy-reshape",
        title: "Shape Manipulation",
        definition:
          "Change the shape of an array without changing its data: `reshape`, `flatten`, `ravel`, `transpose`, `expand_dims`, `squeeze`, `concatenate`, `stack`, `split`.",
        details: [
          "`reshape(new_shape)` — must match total size. Use `-1` for one auto-computed dim.",
          "`ravel()` / `flatten()` — collapse to 1D. `ravel` returns a view if possible, `flatten` always copies.",
          "`T` / `transpose()` — swap axes (2D = matrix transpose).",
          "`np.concatenate([a, b], axis=...)` — join along an existing axis.",
          "`np.stack([a, b], axis=...)` — join along a NEW axis.",
          "`np.vstack` / `np.hstack` — convenience for vertical / horizontal stacking.",
        ],
        examples: [
          {
            title: "reshape",
            code: `import numpy as np

a = np.arange(12)
print(a.reshape(3, 4))
print(a.reshape(2, 6))
print(a.reshape(2, -1))     # -1 means "figure it out": 6
print(a.reshape(-1, 3).shape)`,
            output: `[[ 0  1  2  3]
 [ 4  5  6  7]
 [ 8  9 10 11]]
[[ 0  1  2  3  4  5]
 [ 6  7  8  9 10 11]]
[[ 0  1  2  3  4  5]
 [ 6  7  8  9 10 11]]
(4, 3)`,
          },
          {
            title: "flatten and transpose",
            code: `import numpy as np

m = np.arange(6).reshape(2, 3)
print(m)
print(m.flatten())
print(m.T)             # transpose
print(m.T.shape)`,
            output: `[[0 1 2]
 [3 4 5]]
[0 1 2 3 4 5]
[[0 3]
 [1 4]
 [2 5]]
(3, 2)`,
          },
          {
            title: "Concatenate and stack",
            code: `import numpy as np

a = np.array([1, 2, 3])
b = np.array([4, 5, 6])

print(np.concatenate([a, b]))
print(np.stack([a, b]))            # new axis -> 2D
print(np.vstack([a, b]))
print(np.hstack([a, b]))`,
            output: `[1 2 3 4 5 6]
[[1 2 3]
 [4 5 6]]
[[1 2 3]
 [4 5 6]]
[1 2 3 4 5 6]`,
          },
        ],
      },
      {
        id: "numpy-math",
        title: "Math & Universal Functions",
        definition:
          "Element-wise math (ufuncs), aggregations, and broadcasting let you express in one line what would take a nested loop with lists.",
        details: [
          "Arithmetic: `+ - * / // % **` work element-wise.",
          "ufuncs: `np.sqrt`, `np.exp`, `np.log`, `np.sin`, `np.abs`, `np.maximum`, `np.minimum`, ...",
          "Aggregations: `sum`, `mean`, `std`, `var`, `min`, `max`, `argmin`, `argmax`, `cumsum`. Use `axis=0` (per column) or `axis=1` (per row).",
          "Broadcasting: arrays of compatible shapes get expanded virtually so you can operate on them.",
        ],
        examples: [
          {
            title: "Element-wise math",
            code: `import numpy as np

a = np.array([1, 2, 3, 4])
b = np.array([10, 20, 30, 40])

print(a + b)
print(b - a)
print(a * b)
print(b / a)
print(a ** 2)
print(np.sqrt(b))`,
            output: `[11 22 33 44]
[ 9 18 27 36]
[ 10  40  90 160]
[10. 10. 10. 10.]
[ 1  4  9 16]
[3.16227766 4.47213595 5.47722558 6.32455532]`,
          },
          {
            title: "Aggregations",
            code: `import numpy as np

a = np.array([[1, 2, 3],
              [4, 5, 6],
              [7, 8, 9]])

print(a.sum())             # 45
print(a.mean())            # 5.0
print(a.std())             # standard deviation
print(a.min(), a.max())

print(a.sum(axis=0))       # column sums
print(a.sum(axis=1))       # row sums
print(a.argmax())          # index of overall max (flattened)
print(a.argmax(axis=1))    # per row`,
            output: `45
5.0
2.581988897471611
1 9
[12 15 18]
[ 6 15 24]
8
[2 2 2]`,
          },
          {
            title: "Broadcasting",
            code: `import numpy as np

a = np.array([[1, 2, 3],
              [4, 5, 6]])
b = np.array([10, 20, 30])     # shape (3,)

print(a + b)                   # b is broadcast to each row

c = np.array([[100], [200]])   # shape (2, 1)
print(a + c)                   # c is broadcast across columns

# centering each column
m = a - a.mean(axis=0)
print(m)`,
            output: `[[11 22 33]
 [14 25 36]]
[[101 102 103]
 [204 205 206]]
[[-1.5 -1.5 -1.5]
 [ 1.5  1.5  1.5]]`,
          },
        ],
      },
      {
        id: "numpy-linalg",
        title: "Linear Algebra & Random",
        definition:
          "`np.linalg` covers matrix multiplication, inverse, determinant, eigenvalues, solving linear systems. `np.random` produces random arrays.",
        details: [
          "`a @ b` or `np.matmul(a, b)` — matrix multiplication.",
          "`np.dot` — dot product (also works as matmul for 2D).",
          "`np.linalg.inv`, `np.linalg.det`, `np.linalg.eig`, `np.linalg.solve`.",
          "`np.random.seed(n)` for reproducibility. Modern API: `rng = np.random.default_rng(n)`.",
        ],
        examples: [
          {
            title: "Matrix multiplication",
            code: `import numpy as np

a = np.array([[1, 2], [3, 4]])
b = np.array([[5, 6], [7, 8]])

print(a @ b)             # matrix product
print(a * b)             # element-wise (different!)
print(np.dot(a, b))`,
            output: `[[19 22]
 [43 50]]
[[ 5 12]
 [21 32]]
[[19 22]
 [43 50]]`,
          },
          {
            title: "Solving a linear system Ax = b",
            code: `import numpy as np

A = np.array([[3, 1],
              [1, 2]])
b = np.array([9, 8])

x = np.linalg.solve(A, b)
print(x)
print(A @ x)              # check`,
            output: `[2. 3.]
[9. 8.]`,
          },
          {
            title: "Inverse and determinant",
            code: `import numpy as np

A = np.array([[4, 7],
              [2, 6]])

print(np.linalg.det(A))
print(np.linalg.inv(A))`,
            output: `10.000000000000002
[[ 0.6 -0.7]
 [-0.2  0.4]]`,
          },
          {
            title: "Random sampling (modern API)",
            code: `import numpy as np

rng = np.random.default_rng(42)

print(rng.integers(0, 10, size=5))
print(rng.random(3))
print(rng.normal(loc=0, scale=1, size=4))`,
            output: `[0 7 6 4 4]
[0.04097352 0.01652764 0.81327024]
[ 0.30471708 -1.03998411  0.7504512   0.94056472]`,
          },
        ],
      },
    ],
  },

  // ============================================================
  // 11. PANDAS
  // ============================================================
  {
    id: "pandas",
    title: "Pandas",
    emoji: "🐼",
    description: "Tabular data: Series, DataFrames, indexing, filtering, group-by, merging, time series.",
    topics: [
      {
        id: "pandas-intro",
        title: "What is Pandas?",
        definition:
          "Pandas is the de-facto library for tabular data in Python. The two main types are `Series` (1D labeled array) and `DataFrame` (2D table with labeled rows and columns).",
        details: [
          "Install: `pip install pandas`. Conventional alias: `import pandas as pd`.",
          "Built on top of NumPy — fast vector ops, plus row/column labels.",
          "Reads & writes CSV, Excel, JSON, Parquet, SQL, and many more.",
          "Used everywhere in data science / analytics for cleaning, transforming, and exploring data.",
        ],
        examples: [
          {
            title: "Quick taste",
            code: `import pandas as pd

df = pd.DataFrame({
    "name": ["Alice", "Bob", "Charlie"],
    "age":  [30, 25, 35],
    "city": ["NYC", "LA", "NYC"],
})

print(df)
print()
print(df["age"].mean())
print(df[df["city"] == "NYC"])`,
            output: `      name  age city
0    Alice   30  NYC
1      Bob   25   LA
2  Charlie   35  NYC

30.0
      name  age city
0    Alice   30  NYC
2  Charlie   35  NYC`,
          },
        ],
      },
      {
        id: "pandas-series",
        title: "Series",
        definition:
          "A `Series` is a 1D labeled array — like a column in a spreadsheet. It has values (an underlying NumPy array) and an index (the labels).",
        details: [
          "Create from a list, dict, or NumPy array.",
          "Default index is integer 0..n-1; you can set custom labels.",
          "Access by label `s['a']` or by position `s.iloc[0]`.",
          "All NumPy vector ops work (`s * 2`, `s.mean()`, etc.).",
        ],
        examples: [
          {
            title: "Create and access",
            code: `import pandas as pd

s = pd.Series([10, 20, 30, 40], index=["a", "b", "c", "d"])
print(s)
print()
print(s["b"])
print(s.iloc[0])
print(s["a":"c"])`,
            output: `a    10
b    20
c    30
d    40
dtype: int64

20
10
a    10
b    20
c    30
dtype: int64`,
          },
          {
            title: "From dict, with operations",
            code: `import pandas as pd

prices = pd.Series({"apple": 1.0, "banana": 0.5, "cherry": 3.0})
print(prices)
print()
print(prices * 1.1)
print(prices[prices > 0.7])
print(prices.mean(), prices.max(), prices.idxmax())`,
            output: `apple     1.0
banana    0.5
cherry    3.0
dtype: float64

apple     1.10
banana    0.55
cherry    3.30
dtype: float64
apple     1.0
cherry    3.0
dtype: float64
1.5 3.0 cherry`,
          },
        ],
      },
      {
        id: "pandas-dataframes",
        title: "DataFrames",
        definition:
          "A `DataFrame` is a 2D table with row index and column labels — basically a dict of Series sharing the same index.",
        details: [
          "Create from a dict of lists, list of dicts, NumPy 2D array, or read from a file.",
          "`df.shape`, `df.columns`, `df.index`, `df.dtypes`, `df.info()`, `df.describe()`.",
          "`df.head(n)` / `df.tail(n)` for a quick peek.",
          "Add a column: `df['new'] = ...`. Drop with `df.drop('col', axis=1)`.",
          "Rename columns: `df.rename(columns={'old': 'new'})`.",
        ],
        examples: [
          {
            title: "Create and inspect",
            code: `import pandas as pd

df = pd.DataFrame({
    "name": ["Alice", "Bob", "Charlie", "Dave"],
    "age":  [30, 25, 35, 28],
    "city": ["NYC", "LA", "NYC", "SF"],
    "salary": [70000, 55000, 90000, 65000],
})

print(df)
print()
print(df.shape)
print(df.columns.tolist())
print(df.dtypes)`,
            output: `      name  age city  salary
0    Alice   30  NYC   70000
1      Bob   25   LA   55000
2  Charlie   35  NYC   90000
3     Dave   28   SF   65000

(4, 4)
['name', 'age', 'city', 'salary']
name      object
age        int64
city      object
salary     int64
dtype: object`,
          },
          {
            title: "Quick stats",
            code: `import pandas as pd

df = pd.DataFrame({
    "age":    [30, 25, 35, 28, 40, 22],
    "salary": [70000, 55000, 90000, 65000, 120000, 45000],
})

print(df.describe())
print()
print(df.head(3))
print(df.tail(2))`,
            output: `             age         salary
count   6.000000       6.000000
mean   30.000000   74166.666667
std     6.542171   27145.288006
min    22.000000   45000.000000
25%    25.750000   57500.000000
50%    29.000000   67500.000000
75%    33.750000   85000.000000
max    40.000000  120000.000000

   age  salary
0   30   70000
1   25   55000
2   35   90000

   age  salary
4   40  120000
5   22   45000`,
          },
          {
            title: "Add / drop / rename columns",
            code: `import pandas as pd

df = pd.DataFrame({"a": [1, 2, 3], "b": [10, 20, 30]})

df["sum"] = df["a"] + df["b"]
df["double_a"] = df["a"] * 2
print(df)

df = df.drop("double_a", axis=1)
df = df.rename(columns={"a": "x", "b": "y"})
print(df)`,
            output: `   a   b  sum  double_a
0  1  10   11         2
1  2  20   22         4
2  3  30   33         6
   x   y  sum
0  1  10   11
1  2  20   22
2  3  30   33`,
          },
        ],
      },
      {
        id: "pandas-io",
        title: "Reading & Writing Files",
        definition:
          "Pandas reads almost any tabular format — `read_csv`, `read_excel`, `read_json`, `read_parquet`, `read_sql`. Each has a matching `to_*`.",
        details: [
          "`pd.read_csv(path)` is the workhorse — supports separators, encoding, dtypes, parse_dates, nrows, chunksize, ...",
          "`df.to_csv('out.csv', index=False)` to skip writing the row index.",
          "`pd.read_excel(path)` requires `openpyxl` for `.xlsx`.",
          "`pd.read_clipboard()` is handy for quick experiments.",
        ],
        examples: [
          {
            title: "CSV round-trip",
            code: `import pandas as pd

df = pd.DataFrame({
    "name": ["Alice", "Bob"],
    "age":  [30, 25],
})

df.to_csv("people.csv", index=False)

loaded = pd.read_csv("people.csv")
print(loaded)`,
            output: `    name  age
0  Alice   30
1    Bob   25`,
          },
          {
            title: "read_csv options",
            code: `import pandas as pd

# example useful options:
df = pd.read_csv(
    "people.csv",
    sep=",",                       # field separator
    header=0,                      # row to use as column names
    names=None,                    # override column names
    usecols=["name", "age"],       # only load these
    dtype={"age": "Int64"},        # nullable integer
    parse_dates=["dob"] if False else None,
    na_values=["", "NA", "?"],     # extra strings to treat as NaN
    nrows=1000,                    # read only first N rows
)
print(df)`,
            output: `    name  age
0  Alice   30
1    Bob   25`,
          },
        ],
      },
      {
        id: "pandas-selecting",
        title: "Selecting & Filtering",
        definition:
          "Pick rows and columns by label with `.loc`, by integer position with `.iloc`, or with boolean masks (which is the most common in real work).",
        details: [
          "`df['col']` — single column (Series). `df[['col1','col2']]` — multiple columns (DataFrame).",
          "`df.loc[row_label, col_label]` — label-based.",
          "`df.iloc[row_pos, col_pos]` — position-based.",
          "Boolean masks: `df[df['age'] > 30]`. Combine with `&`, `|`, wrap each cond in parens.",
          "`df.query(\"age > 30 and city == 'NYC'\")` is a readable alternative.",
          "`df.isin([...])` for membership checks.",
        ],
        examples: [
          {
            title: "Column / row selection",
            code: `import pandas as pd

df = pd.DataFrame({
    "name": ["Alice", "Bob", "Charlie", "Dave"],
    "age":  [30, 25, 35, 28],
    "city": ["NYC", "LA", "NYC", "SF"],
}, index=["a", "b", "c", "d"])

print(df["age"])               # Series
print()
print(df[["name", "city"]])    # DataFrame
print()
print(df.loc["b"])             # row by label
print()
print(df.iloc[0])              # row by position`,
            output: `a    30
b    25
c    35
d    28
Name: age, dtype: int64

      name city
a    Alice  NYC
b      Bob   LA
c  Charlie  NYC
d     Dave   SF

name    Bob
age      25
city     LA
Name: b, dtype: object

name    Alice
age        30
city      NYC
Name: a, dtype: object`,
          },
          {
            title: "loc and iloc with slices",
            code: `import pandas as pd

df = pd.DataFrame({
    "name": ["Alice", "Bob", "Charlie", "Dave"],
    "age":  [30, 25, 35, 28],
    "city": ["NYC", "LA", "NYC", "SF"],
})

# rows by index range, columns by name
print(df.loc[0:2, ["name", "age"]])
print()
# rows and cols by position
print(df.iloc[0:2, 0:2])`,
            output: `      name  age
0    Alice   30
1      Bob   25
2  Charlie   35

      name  age
0    Alice   30
1      Bob   25`,
          },
          {
            title: "Boolean filtering",
            code: `import pandas as pd

df = pd.DataFrame({
    "name": ["Alice", "Bob", "Charlie", "Dave", "Eve"],
    "age":  [30, 25, 35, 28, 40],
    "city": ["NYC", "LA", "NYC", "SF", "NYC"],
})

print(df[df["age"] > 28])
print()
print(df[(df["age"] > 25) & (df["city"] == "NYC")])
print()
print(df[df["city"].isin(["NYC", "SF"])])
print()
print(df.query("age > 28 and city == 'NYC'"))`,
            output: `      name  age city
0    Alice   30  NYC
2  Charlie   35  NYC
4      Eve   40  NYC

      name  age city
0    Alice   30  NYC
2  Charlie   35  NYC
4      Eve   40  NYC

      name  age city
0    Alice   30  NYC
2  Charlie   35  NYC
3     Dave   28   SF
4      Eve   40  NYC

      name  age city
0    Alice   30  NYC
2  Charlie   35  NYC
4      Eve   40  NYC`,
          },
        ],
      },
      {
        id: "pandas-missing-data",
        title: "Missing Data",
        definition:
          "Missing values are represented as `NaN` (or `pd.NA`). Pandas has methods to detect, drop, or fill them.",
        details: [
          "`df.isna()` / `df.isnull()` — boolean mask of missing.",
          "`df.dropna()` — drop rows with any NaN. Use `subset=` to limit, `how='all'` to drop only all-NaN.",
          "`df.fillna(value)` — replace NaN with a value. Can pass a dict per column.",
          "`df.ffill()` / `df.bfill()` — forward / backward fill.",
        ],
        examples: [
          {
            title: "Detect, drop, fill",
            code: `import pandas as pd
import numpy as np

df = pd.DataFrame({
    "a": [1, 2, np.nan, 4],
    "b": [np.nan, 20, 30, np.nan],
    "c": [100, 200, 300, 400],
})

print(df.isna())
print()
print(df.isna().sum())            # missing per column
print()
print(df.dropna())                # drop any row with NaN
print()
print(df.fillna(0))               # fill all NaN with 0
print()
print(df.fillna({"a": -1, "b": df["b"].mean()}))`,
            output: `       a      b      c
0  False   True  False
1  False  False  False
2   True  False  False
3  False   True  False

a    1
b    2
c    0
dtype: int64

     a     b    c
1  2.0  20.0  200

     a     b    c
0  1.0   0.0  100
1  2.0  20.0  200
2  0.0  30.0  300
3  4.0   0.0  400

     a     b    c
0  1.0  25.0  100
1  2.0  20.0  200
2 -1.0  30.0  300
3  4.0  25.0  400`,
          },
        ],
      },
      {
        id: "pandas-sort-rank",
        title: "Sorting & Ranking",
        definition:
          "Sort rows by one or more columns with `sort_values`. Sort by index with `sort_index`. Get ranks with `rank`.",
        details: [
          "`df.sort_values('col')`, `ascending=False` for descending.",
          "Sort by multiple columns: pass a list and a list of `ascending=`.",
          "`df.sort_index()` — sort rows by their index labels.",
          "`df['col'].rank()` — assign ranks (handles ties).",
        ],
        examples: [
          {
            title: "sort_values",
            code: `import pandas as pd

df = pd.DataFrame({
    "name": ["Alice", "Bob", "Charlie", "Dave"],
    "age":  [30, 25, 35, 28],
    "salary": [70000, 55000, 90000, 65000],
})

print(df.sort_values("age"))
print()
print(df.sort_values("salary", ascending=False))
print()
print(df.sort_values(["city" if False else "age", "salary"],
                    ascending=[True, False]))`,
            output: `      name  age  salary
1      Bob   25   55000
3     Dave   28   65000
0    Alice   30   70000
2  Charlie   35   90000

      name  age  salary
2  Charlie   35   90000
0    Alice   30   70000
3     Dave   28   65000
1      Bob   25   55000

      name  age  salary
1      Bob   25   55000
3     Dave   28   65000
0    Alice   30   70000
2  Charlie   35   90000`,
          },
        ],
      },
      {
        id: "pandas-groupby",
        title: "GroupBy & Aggregation",
        definition:
          "`groupby` splits the DataFrame into groups, applies a function to each, and combines the results. The split-apply-combine pattern.",
        details: [
          "`df.groupby('col')` — group by one column. Pass a list for multiple.",
          "Apply: `.sum()`, `.mean()`, `.count()`, `.min()`, `.max()`, `.std()`, `.size()`.",
          "`agg` for multiple aggregations: `df.groupby('a').agg({'b': 'mean', 'c': ['sum', 'max']})`.",
          "`transform` — apply per group but keep original shape (e.g. group-relative z-scores).",
          "`pivot_table` is groupby-with-reshape — a pivot in spreadsheet terms.",
        ],
        examples: [
          {
            title: "Basic groupby",
            code: `import pandas as pd

df = pd.DataFrame({
    "team": ["A", "A", "B", "B", "C", "C"],
    "player": ["x", "y", "z", "w", "v", "u"],
    "points": [10, 20, 5, 8, 30, 25],
})

print(df.groupby("team")["points"].sum())
print()
print(df.groupby("team")["points"].mean())
print()
print(df.groupby("team").agg({"points": ["sum", "mean", "max"]}))`,
            output: `team
A    30
B    13
C    55
Name: points, dtype: int64

team
A    15.0
B     6.5
C    27.5
Name: points, dtype: float64

      points
         sum  mean    max
team
A         30  15.0     20
B         13   6.5      8
C         55  27.5     30`,
          },
          {
            title: "Multiple keys",
            code: `import pandas as pd

df = pd.DataFrame({
    "city":   ["NYC", "NYC", "LA", "LA", "NYC", "LA"],
    "gender": ["M", "F", "M", "F", "M", "F"],
    "income": [50, 60, 45, 70, 80, 90],
})

print(df.groupby(["city", "gender"])["income"].mean())`,
            output: `city  gender
LA    F         80.0
      M         45.0
NYC   F         60.0
      M         65.0
Name: income, dtype: float64`,
          },
          {
            title: "pivot_table",
            code: `import pandas as pd

df = pd.DataFrame({
    "city":   ["NYC", "NYC", "LA", "LA", "NYC", "LA"],
    "gender": ["M", "F", "M", "F", "M", "F"],
    "income": [50, 60, 45, 70, 80, 90],
})

print(pd.pivot_table(df, index="city", columns="gender",
                     values="income", aggfunc="mean"))`,
            output: `gender     F     M
city
LA      80.0  45.0
NYC     60.0  65.0`,
          },
          {
            title: "transform — group-relative",
            code: `import pandas as pd

df = pd.DataFrame({
    "team": ["A", "A", "B", "B", "C", "C"],
    "score": [10, 20, 5, 8, 30, 25],
})

# add a column with the team mean alongside each row
df["team_mean"] = df.groupby("team")["score"].transform("mean")
df["diff_from_mean"] = df["score"] - df["team_mean"]
print(df)`,
            output: `  team  score  team_mean  diff_from_mean
0    A     10       15.0            -5.0
1    A     20       15.0             5.0
2    B      5        6.5            -1.5
3    B      8        6.5             1.5
4    C     30       27.5             2.5
5    C     25       27.5            -2.5`,
          },
        ],
      },
      {
        id: "pandas-merge",
        title: "Merging, Joining & Concat",
        definition:
          "Combine DataFrames the way SQL joins tables: `merge` (on keys), `join` (on index), `concat` (stack rows or columns).",
        details: [
          "`pd.merge(left, right, on='key', how='inner|left|right|outer')`.",
          "`pd.concat([df1, df2])` — stack rows. `axis=1` to stack columns.",
          "`df.join(other)` — merge on index by default.",
        ],
        examples: [
          {
            title: "merge",
            code: `import pandas as pd

users = pd.DataFrame({
    "user_id": [1, 2, 3],
    "name": ["Alice", "Bob", "Charlie"],
})

orders = pd.DataFrame({
    "order_id": [101, 102, 103, 104],
    "user_id":  [1, 2, 1, 4],
    "amount":   [50, 75, 30, 90],
})

print(pd.merge(users, orders, on="user_id", how="inner"))
print()
print(pd.merge(users, orders, on="user_id", how="left"))
print()
print(pd.merge(users, orders, on="user_id", how="outer"))`,
            output: `   user_id     name  order_id  amount
0        1    Alice       101      50
1        1    Alice       103      30
2        2      Bob       102      75

   user_id     name  order_id  amount
0        1    Alice     101.0    50.0
1        1    Alice     103.0    30.0
2        2      Bob     102.0    75.0
3        3  Charlie       NaN     NaN

   user_id     name  order_id  amount
0        1    Alice     101.0    50.0
1        1    Alice     103.0    30.0
2        2      Bob     102.0    75.0
3        3  Charlie       NaN     NaN
4        4      NaN     104.0    90.0`,
          },
          {
            title: "concat",
            code: `import pandas as pd

a = pd.DataFrame({"x": [1, 2], "y": [3, 4]})
b = pd.DataFrame({"x": [5, 6], "y": [7, 8]})

print(pd.concat([a, b], ignore_index=True))
print()
print(pd.concat([a, b], axis=1))`,
            output: `   x  y
0  1  3
1  2  4
2  5  7
3  6  8

   x  y  x  y
0  1  3  5  7
1  2  4  6  8`,
          },
        ],
      },
      {
        id: "pandas-apply",
        title: "apply, map, vectorized ops",
        definition:
          "Run a function on every cell, row, or column. Prefer vectorized operations when possible — they're much faster than `apply`.",
        details: [
          "`Series.map(fn)` — element-wise on a Series.",
          "`DataFrame.apply(fn, axis=0|1)` — across columns (axis=0) or rows (axis=1).",
          "`DataFrame.applymap(fn)` — element-wise on every cell (deprecated → use `df.map`).",
          "Vectorized string methods live under `.str` (e.g. `df['name'].str.lower()`).",
        ],
        examples: [
          {
            title: "Series.map and vectorized math",
            code: `import pandas as pd

s = pd.Series([1, 2, 3, 4])

print(s.map(lambda x: x ** 2))
print()
print(s ** 2)                  # same result, vectorized & faster

names = pd.Series(["alice", "bob", "charlie"])
print(names.str.upper())
print(names.str.len())`,
            output: `0     1
1     4
2     9
3    16
dtype: int64

0     1
1     4
2     9
3    16
dtype: int64
0      ALICE
1        BOB
2    CHARLIE
dtype: object
0    5
1    3
2    7
dtype: int64`,
          },
          {
            title: "DataFrame.apply",
            code: `import pandas as pd

df = pd.DataFrame({
    "a": [1, 2, 3],
    "b": [10, 20, 30],
})

print(df.apply(sum, axis=0))    # column sums
print()
print(df.apply(sum, axis=1))    # row sums
print()
df["score"] = df.apply(lambda r: r["a"] * 2 + r["b"], axis=1)
print(df)`,
            output: `a     6
b    60
dtype: int64

0    11
1    22
2    33
dtype: int64

   a   b  score
0  1  10     12
1  2  20     24
2  3  30     36`,
          },
        ],
      },
      {
        id: "pandas-datetime",
        title: "Date & Time",
        definition:
          "Pandas has first-class datetime support. Convert with `to_datetime`, access components via `.dt`, and resample / rolling-window time series.",
        details: [
          "`pd.to_datetime(series)` parses strings into datetime64.",
          "`.dt.year`, `.dt.month`, `.dt.day`, `.dt.dayofweek`, `.dt.day_name()`.",
          "Set the index to a datetime to use `.resample('D'|'M'|'Y')` and `.rolling(window)`.",
          "`pd.date_range(start, periods=10, freq='D')` to build a date index.",
        ],
        examples: [
          {
            title: "Parsing and components",
            code: `import pandas as pd

df = pd.DataFrame({
    "event": ["login", "purchase", "logout"],
    "ts":    ["2026-04-26 09:30", "2026-04-26 11:15", "2026-04-27 08:00"],
})

df["ts"] = pd.to_datetime(df["ts"])
df["day"]   = df["ts"].dt.day_name()
df["hour"]  = df["ts"].dt.hour

print(df)`,
            output: `      event                  ts        day  hour
0     login 2026-04-26 09:30:00     Sunday     9
1  purchase 2026-04-26 11:15:00     Sunday    11
2    logout 2026-04-27 08:00:00     Monday     8`,
          },
          {
            title: "Date range and resampling",
            code: `import pandas as pd
import numpy as np

idx = pd.date_range("2026-01-01", periods=12, freq="D")
s = pd.Series(np.arange(12), index=idx)
print(s)

# weekly sums
print(s.resample("W").sum())

# 3-day rolling mean
print(s.rolling(3).mean())`,
            output: `2026-01-01     0
2026-01-02     1
2026-01-03     2
2026-01-04     3
2026-01-05     4
2026-01-06     5
2026-01-07     6
2026-01-08     7
2026-01-09     8
2026-01-10     9
2026-01-11    10
2026-01-12    11
Freq: D, dtype: int64
2026-01-04     6
2026-01-11    49
2026-01-18    21
Freq: W-SUN, dtype: int64
2026-01-01     NaN
2026-01-02     NaN
2026-01-03     1.0
2026-01-04     2.0
2026-01-05     3.0
2026-01-06     4.0
2026-01-07     5.0
2026-01-08     6.0
2026-01-09     7.0
2026-01-10     8.0
2026-01-11     9.0
2026-01-12    10.0
Freq: D, dtype: float64`,
          },
        ],
      },
    ],
  },

  // ============================================================
  // 12. PLOTTING (MATPLOTLIB & SEABORN)
  // ============================================================
  {
    id: "plotting",
    title: "Plotting & Visualization",
    emoji: "📈",
    description: "Make charts with matplotlib and seaborn — line, bar, scatter, hist, heatmaps, and more.",
    topics: [
      {
        id: "matplotlib-intro",
        title: "Matplotlib Basics",
        definition:
          "Matplotlib is the foundational plotting library. Most plots follow this pattern: create a figure → add data → label → show.",
        details: [
          "Install: `pip install matplotlib`. Conventional alias: `import matplotlib.pyplot as plt`.",
          "Two APIs: pyplot (quick, MATLAB-style) and object-oriented (figure + axes — preferred).",
          "Always end with `plt.show()` (in scripts) or rely on Jupyter's auto-display.",
          "Save with `plt.savefig('chart.png', dpi=200, bbox_inches='tight')`.",
        ],
        examples: [
          {
            title: "Your first plot",
            code: `import matplotlib.pyplot as plt

x = [1, 2, 3, 4, 5]
y = [1, 4, 9, 16, 25]

plt.plot(x, y)
plt.title("y = x squared")
plt.xlabel("x")
plt.ylabel("y")
plt.grid(True)
plt.show()`,
          },
          {
            title: "Object-oriented style (preferred)",
            code: `import matplotlib.pyplot as plt
import numpy as np

x = np.linspace(0, 2 * np.pi, 100)
y = np.sin(x)

fig, ax = plt.subplots(figsize=(8, 4))
ax.plot(x, y, label="sin(x)", color="tab:blue", linewidth=2)
ax.set_title("Sine wave")
ax.set_xlabel("x")
ax.set_ylabel("sin(x)")
ax.legend()
ax.grid(True, alpha=0.3)
plt.show()`,
          },
        ],
      },
      {
        id: "line-plots",
        title: "Line Plots",
        definition:
          "`ax.plot(x, y)` draws a line. Use it for time series, trends, or anything where order along x matters.",
        details: [
          "Pass kwargs: `color=`, `linewidth=`, `linestyle=` ('-', '--', ':', '-.'), `marker=` ('o', 's', '^', '*'), `label=`.",
          "Plot multiple lines by calling `plot()` multiple times on the same axes.",
          "Add a legend: `ax.legend()`.",
        ],
        examples: [
          {
            title: "Multiple lines, styling",
            code: `import matplotlib.pyplot as plt
import numpy as np

x = np.linspace(0, 10, 100)

fig, ax = plt.subplots()
ax.plot(x, np.sin(x), label="sin", linestyle="-",  color="tab:blue")
ax.plot(x, np.cos(x), label="cos", linestyle="--", color="tab:red")
ax.plot(x, np.sin(x) * np.cos(x), label="sin·cos",
        linestyle=":", color="tab:green", linewidth=2)

ax.set_title("Trig functions")
ax.set_xlabel("x")
ax.set_ylabel("y")
ax.legend()
ax.grid(True, alpha=0.3)
plt.show()`,
          },
          {
            title: "Markers + line",
            code: `import matplotlib.pyplot as plt

months = ["Jan", "Feb", "Mar", "Apr", "May"]
sales  = [100, 130, 90, 160, 200]

plt.plot(months, sales, marker="o", linewidth=2, color="purple")
plt.title("Monthly sales")
plt.ylabel("sales ($)")
plt.show()`,
          },
        ],
      },
      {
        id: "bar-charts",
        title: "Bar Charts",
        definition:
          "`ax.bar(categories, values)` for vertical bars; `ax.barh(...)` for horizontal. Use for comparing categories.",
        details: [
          "Pass `color=`, `edgecolor=`, `width=`.",
          "Stacked bars: call `bar` twice with the second `bottom=first_values`.",
          "Grouped bars: shift x positions for each series.",
        ],
        examples: [
          {
            title: "Vertical bar chart",
            code: `import matplotlib.pyplot as plt

teams = ["A", "B", "C", "D"]
points = [25, 40, 18, 32]

fig, ax = plt.subplots()
ax.bar(teams, points, color=["tab:blue", "tab:orange", "tab:green", "tab:red"])
ax.set_title("Team points")
ax.set_ylabel("points")
plt.show()`,
          },
          {
            title: "Horizontal bar chart",
            code: `import matplotlib.pyplot as plt

langs = ["Python", "JS", "Go", "Rust", "C++"]
votes = [120, 95, 60, 45, 80]

fig, ax = plt.subplots()
ax.barh(langs, votes, color="teal")
ax.set_title("Favorite languages")
ax.set_xlabel("votes")
plt.show()`,
          },
          {
            title: "Grouped bars",
            code: `import matplotlib.pyplot as plt
import numpy as np

teams = ["A", "B", "C"]
g1 = [20, 35, 30]
g2 = [25, 32, 34]

x = np.arange(len(teams))
width = 0.35

fig, ax = plt.subplots()
ax.bar(x - width/2, g1, width, label="Q1")
ax.bar(x + width/2, g2, width, label="Q2")
ax.set_xticks(x)
ax.set_xticklabels(teams)
ax.set_title("Quarterly performance")
ax.legend()
plt.show()`,
          },
        ],
      },
      {
        id: "scatter-plots",
        title: "Scatter Plots",
        definition:
          "`ax.scatter(x, y)` draws unconnected points. Use to inspect relationships between two numeric variables.",
        details: [
          "`s=` — point size (scalar or array).",
          "`c=` — color (single value or array — combine with `cmap=` for a colormap).",
          "`alpha=` — transparency, useful when many points overlap.",
        ],
        examples: [
          {
            title: "Basic scatter",
            code: `import matplotlib.pyplot as plt
import numpy as np

rng = np.random.default_rng(0)
x = rng.normal(size=200)
y = 2 * x + rng.normal(scale=0.5, size=200)

plt.scatter(x, y, alpha=0.6, edgecolor="black")
plt.title("Linear relationship + noise")
plt.xlabel("x")
plt.ylabel("y")
plt.show()`,
          },
          {
            title: "Bubble chart with colormap",
            code: `import matplotlib.pyplot as plt
import numpy as np

rng = np.random.default_rng(1)
n = 100
x = rng.random(n)
y = rng.random(n)
sizes = rng.integers(20, 400, n)
colors = rng.random(n)

scatter = plt.scatter(x, y, s=sizes, c=colors, cmap="viridis", alpha=0.7)
plt.colorbar(scatter, label="value")
plt.title("Bubble chart")
plt.show()`,
          },
        ],
      },
      {
        id: "histograms",
        title: "Histograms & Distributions",
        definition:
          "A histogram bins values and shows their frequency. Use to understand the distribution of a single numeric variable.",
        details: [
          "`ax.hist(values, bins=)` — `bins` can be an int or a sequence of edges.",
          "`density=True` normalizes to a probability density.",
          "`ax.boxplot(values)` shows median, quartiles, and outliers.",
        ],
        examples: [
          {
            title: "Histogram",
            code: `import matplotlib.pyplot as plt
import numpy as np

rng = np.random.default_rng(42)
data = rng.normal(loc=100, scale=15, size=1000)

plt.hist(data, bins=30, color="skyblue", edgecolor="black")
plt.title("Distribution of values")
plt.xlabel("value")
plt.ylabel("frequency")
plt.show()`,
          },
          {
            title: "Two distributions overlapping",
            code: `import matplotlib.pyplot as plt
import numpy as np

rng = np.random.default_rng(0)
a = rng.normal(loc=0, scale=1, size=500)
b = rng.normal(loc=2, scale=1, size=500)

plt.hist(a, bins=30, alpha=0.6, label="A")
plt.hist(b, bins=30, alpha=0.6, label="B")
plt.legend()
plt.title("Two normal distributions")
plt.show()`,
          },
          {
            title: "Box plot",
            code: `import matplotlib.pyplot as plt
import numpy as np

rng = np.random.default_rng(0)
data = [rng.normal(loc=m, scale=1, size=100) for m in (0, 2, -1, 3)]

plt.boxplot(data, labels=["A", "B", "C", "D"])
plt.title("Box plots by group")
plt.ylabel("value")
plt.show()`,
          },
        ],
      },
      {
        id: "subplots",
        title: "Subplots & Layout",
        definition:
          "Place multiple axes in a single figure with `plt.subplots(rows, cols)`. Useful for dashboards and side-by-side comparisons.",
        details: [
          "`fig, axes = plt.subplots(2, 2, figsize=(10, 8))` returns a 2x2 array of Axes.",
          "Index axes as `axes[r, c]` (or `axes[i]` for 1D).",
          "`fig.suptitle()` adds an overall title. `fig.tight_layout()` fixes spacing.",
        ],
        examples: [
          {
            title: "2x2 grid",
            code: `import matplotlib.pyplot as plt
import numpy as np

x = np.linspace(0, 2 * np.pi, 100)
fig, axes = plt.subplots(2, 2, figsize=(10, 6))

axes[0, 0].plot(x, np.sin(x));  axes[0, 0].set_title("sin")
axes[0, 1].plot(x, np.cos(x));  axes[0, 1].set_title("cos")
axes[1, 0].plot(x, np.tan(x));  axes[1, 0].set_title("tan")
axes[1, 0].set_ylim(-5, 5)
axes[1, 1].plot(x, x ** 2);     axes[1, 1].set_title("x^2")

fig.suptitle("A grid of plots", fontsize=14)
fig.tight_layout()
plt.show()`,
          },
        ],
      },
      {
        id: "pandas-plot",
        title: "Plotting from Pandas",
        definition:
          "Pandas has `.plot()` built in (using matplotlib under the hood). Often the fastest way to chart a DataFrame.",
        details: [
          "`df.plot()` — line plot of all numeric columns.",
          "`df.plot(kind='bar' | 'barh' | 'hist' | 'scatter' | 'box' | 'pie' | 'area')`.",
          "`df['col'].plot.hist(bins=20)` — short form per column.",
          "Returns the matplotlib Axes — you can keep customizing it.",
        ],
        examples: [
          {
            title: "Line plot from a DataFrame",
            code: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

dates = pd.date_range("2026-01-01", periods=30)
df = pd.DataFrame({
    "sales": np.random.default_rng(0).integers(50, 200, 30),
    "returns": np.random.default_rng(1).integers(0, 30, 30),
}, index=dates)

ax = df.plot(figsize=(10, 4), title="Daily sales vs returns")
ax.set_ylabel("count")
plt.show()`,
          },
          {
            title: "Bar plot grouped",
            code: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.DataFrame({
    "Q1": [25, 40, 18, 32],
    "Q2": [30, 38, 22, 35],
    "Q3": [28, 42, 20, 30],
}, index=["A", "B", "C", "D"])

df.plot(kind="bar", figsize=(8, 4))
plt.title("Quarterly results by team")
plt.ylabel("points")
plt.show()`,
          },
          {
            title: "Histogram of a column",
            code: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

df = pd.DataFrame({"score": np.random.default_rng(0).normal(70, 10, 500)})
df["score"].plot.hist(bins=30, edgecolor="black")
plt.title("Score distribution")
plt.show()`,
          },
        ],
      },
      {
        id: "seaborn",
        title: "Seaborn (Statistical Plots)",
        definition:
          "Seaborn is a higher-level library built on matplotlib. It has nicer defaults and ready-made statistical plots.",
        details: [
          "Install: `pip install seaborn`. Conventional alias: `import seaborn as sns`.",
          "`sns.set_theme()` for nicer defaults.",
          "Common plots: `sns.scatterplot`, `sns.lineplot`, `sns.histplot`, `sns.boxplot`, `sns.barplot`, `sns.heatmap`, `sns.pairplot`, `sns.regplot`.",
          "Most accept a DataFrame plus column-name kwargs (`x=`, `y=`, `hue=`).",
        ],
        examples: [
          {
            title: "Scatter with hue",
            code: `import seaborn as sns
import matplotlib.pyplot as plt

tips = sns.load_dataset("tips")
sns.set_theme()

sns.scatterplot(data=tips, x="total_bill", y="tip", hue="sex", size="size")
plt.title("Tips by bill, colored by sex, sized by party")
plt.show()`,
          },
          {
            title: "Heatmap of correlations",
            code: `import seaborn as sns
import matplotlib.pyplot as plt

tips = sns.load_dataset("tips")
corr = tips.select_dtypes("number").corr()

sns.heatmap(corr, annot=True, cmap="coolwarm", fmt=".2f")
plt.title("Correlation matrix")
plt.show()`,
          },
          {
            title: "Pairplot — scan all relationships",
            code: `import seaborn as sns

iris = sns.load_dataset("iris")
sns.pairplot(iris, hue="species")`,
          },
          {
            title: "Box plot by category",
            code: `import seaborn as sns
import matplotlib.pyplot as plt

tips = sns.load_dataset("tips")
sns.boxplot(data=tips, x="day", y="total_bill", hue="smoker")
plt.title("Bill distribution by day, split by smoker")
plt.show()`,
          },
        ],
      },
    ],
  },
];
