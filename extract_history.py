import subprocess
import re
import os
import hashlib
import json
import datetime

ICON_DIR = os.path.join("Animals-Icons-Set", "Animals Icons Set", "Animals_png_small")

def get_creation_info(symbol_name, symbol_type, file_path):
    range_arg = f"/{symbol_type} {symbol_name}/,/^}}/:{file_path}"
    cmd = ["git", "log", "-L", range_arg, "--reverse", "--format=%as|%an", "--no-patch"]
    try:
        result = subprocess.run(cmd, capture_output=True, text=True, check=False)
        output = result.stdout.strip().split('\n')
        if output and '|' in output[0]:
            return output[0].split('|')
    except:
        pass
    return None, None

def get_animal_assignment(name):
    try:
        animals = sorted([f for f in os.listdir(ICON_DIR) if f.endswith('.png')])
        if not animals: return "Default.png", "Unknown"
        
        idx = int(hashlib.md5(name.encode()).hexdigest(), 16) % len(animals)
        animal_file = animals[idx]
        return animal_file, animal_file.replace('.png', '')
    except:
        return "Default.png", "Unknown"

def main(file_name):
    print(f"🔍 Analyzing {file_name}...")
    
    pattern = re.compile(r'(class|func)\s+([a-zA-Z0-9_]+)')
    with open(file_name, 'r', encoding='utf-8') as f:
        symbols = list(set(pattern.findall(f.read())))

    history_data = []
    for stype, sname in symbols:
        date, author = get_creation_info(sname, stype, file_name)
        if date:
            icon_file, animal_name = get_animal_assignment(sname)
            history_data.append({
                "date": date,
                "author": author,
                "symbol": sname,
                "type": stype,
                "icon": icon_file,
                "animal": animal_name,
                "icon_path": os.path.join(ICON_DIR, icon_file)
            })

    history_data.sort(key=lambda x: x['date'])

    with open("history_with_icons.json", "w", encoding="utf-8") as f:
        json.dump(history_data, f, indent=4, ensure_ascii=False)

    print("\n" + "="*50)
    print(f"{'DATE':12} | {'ANIMAL':10} | {'AUTHOR':12} | {'SYMBOL'}")
    print("-"*50)
    for h in history_data:
        print(f"{h['date']:12} | {h['animal']:10} | {h['author']:12} | {h['symbol']}")

    generate_html_report(history_data)

def generate_html_report(history_data, output_file="history_book.html"):
    icon_rel_path = "./Animals-Icons-Set/Animals Icons Set/Animals_png_small"
    
    now = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
    
    html_content = f"""
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <title>Code Genealogy - History Book</title>
        <style>
            body {{ font-family: 'Helvetica Neue', Arial, sans-serif; background: #fdf6e3; color: #586e75; padding: 40px; }}
            .container {{ max-width: 800px; margin: 0 auto; }}
            h1 {{ text-align: center; color: #268bd2; border-bottom: 2px solid #268bd2; padding-bottom: 10px; }}
            .timeline {{ position: relative; margin-top: 30px; }}
            .card {{ 
                background: white; border-radius: 15px; padding: 20px; margin-bottom: 20px;
                display: flex; align-items: center; box-shadow: 0 4px 6px rgba(0,0,0,0.1);
                transition: transform 0.2s;
            }}
            .card:hover {{ transform: scale(1.02); }}
            .animal-icon {{ width: 80px; height: 80px; margin-right: 25px; object-fit: contain; }}
            .info {{ flex-grow: 1; }}
            .date {{ font-size: 0.9em; color: #93a1a1; }}
            .symbol {{ font-size: 1.4em; font-weight: bold; color: #073642; margin: 5px 0; }}
            .author {{ font-size: 1em; color: #2aa198; }}
            .footer {{ text-align: center; margin-top: 50px; font-size: 0.8em; color: #93a1a1; }}
        </style>
    </head>
    <body>
        <div class="container">
            <h1>📖 Code Genealogy: The history of sheet.swift</h1>
            <div class="timeline">
    """

    for h in history_data:
        img_src = f"{icon_rel_path}/{h['icon']}"
        
        html_content += f"""
                <div class="card">
                    <img src="{img_src}" class="animal-icon" alt="{h['animal']}">
                    <div class="info">
                        <div class="date">📅 {h['date']}</div>
                        <div class="symbol">{h['symbol']} <small style="font-weight:normal; font-size:0.6em; color:#859900;">({h['type']})</small></div>
                        <div class="author">👤 Creator: <strong>{h['author']}</strong></div>
                    </div>
                </div>
        """

    html_content += f"""
            </div>
            <div class="footer">Generated at {now} | Analysis by Git Archaeology Tool</div>
        </div>
    </body>
    </html>
    """

    with open(output_file, "w", encoding="utf-8") as f:
        f.write(html_content)
    print(f"\n✨ Finished！ Open '{output_file}'")



if __name__ == "__main__":
    main("sheet.swift")
