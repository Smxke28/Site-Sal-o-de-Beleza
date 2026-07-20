import urllib.request
ids = [
    "1500917293891-ef795e70e1f6",
    "1502823403499-6ccfcf4fb453",
    "1494790108377-be9c29b29330",
    "1534528741775-53994a69daeb",
    "1522337660859-02fbefca4702",
    "1512496015851-a1dc8a47cd39",
    "1487412947147-5cebf100ffc2"
]
for i in ids:
    try:
        url = f"https://source.unsplash.com/{i}/400x400"
        print(url)
    except Exception as e:
        print(f"{i} - {e}")
