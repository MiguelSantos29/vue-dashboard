import json
import random
import sys
from pathlib import Path


MONTH_KEYS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"]


def build_city_metrics(city_name):
    data = {
        "nome": city_name,
        "moradiasM": random.randint(0, 100),
        "aumentoP": random.randint(-100, 100),
        "percent": random.randint(0, 100),
        "procura": random.randint(0, 100),
    }
    for month in MONTH_KEYS:
        data[month] = random.randint(0, 50)
    return data


def main():
    input_path = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("db.json")
    output_path = Path(sys.argv[2]) if len(sys.argv) > 2 else input_path

    with input_path.open(encoding="utf-8") as f:
        db = json.load(f)

    listing_keys = [
        key for key in db.keys() if key.endswith(".listings") or key.endswith(".listining")
    ]

    cities = []
    next_id = 1
    for key in listing_keys:
        city = key.rsplit(".", 1)[0]
        city_key = f"cidades.{city}"
        if city_key in db:
            print(f"Skipping city '{city_key}' because key already exists.")
            continue
        cities.append({"id": next_id, "nome": city})
        next_id += 1
        db[city_key] = build_city_metrics(city)

    if cities:
        db["cidades"] = cities

    with output_path.open("w", encoding="utf-8") as f:
        json.dump(db, f, indent=2, ensure_ascii=False)


if __name__ == "__main__":
    main()
