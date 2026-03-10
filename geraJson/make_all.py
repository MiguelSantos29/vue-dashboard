import json
from pathlib import Path

from add_city_metrics import build_city_metrics
from build_jsondb import collect_data


def main():
    base_dir = Path("db")
    output_path = Path("db.json")

    db = collect_data(base_dir)

    listing_keys = [
        key for key in db.keys() if key.endswith(".listings") or key.endswith(".listining")
    ]
    cities = []
    next_id = 1
    for key in listing_keys:
        city = key.rsplit(".", 1)[0]
        city_key = f"cidades.{city}"
        if city_key in db:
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
