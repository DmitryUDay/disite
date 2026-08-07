import os
import re

def process_css_file(file_path):
    with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
        content = f.read()

    # Регулярка под css-комментарии: /* ... */
    # flags=re.DOTALL нужен, чтобы .* подхватывал и переносы строк (\n)
    pattern = re.compile(r'/\*.*?\*/', re.DOTALL)
    
    matches = list(pattern.finditer(content))
    if not matches:
        return

    print(f"\n==========================================")
    print(f"📂 Файл: {file_path}")
    print(f"==========================================")

    # Идем с конца, чтобы индексы символов в строке не съезжали при удалении
    modified_content = content
    for match in reversed(matches):
        comment_text = match.group(0)
        
        print("\nНайден комментарий:")
        print("------------------------------------------")
        print(comment_text)
        print("------------------------------------------")
        
        user_input = input("Удалить? [Enter — Да, 1 — Оставить/Пропустить]: ").strip()
        
        if user_input == "1":
            print("➡️  Пропущено (оставляем)")
        else:
            # Вырезаем найденный кусок из итоговой строки
            start, end = match.span()
            modified_content = modified_content[:start] + modified_content[end:]
            print("✂️  Удалено!")

    # Если контент изменился — перезаписываем файл
    if modified_content != content:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(modified_content)
        print(f"\n💾 Файл {file_path} успешно сохранен!")

def main():
    # Точка старта — текущая директория, где запущен скрипт
    root_dir = os.getcwd()
    print(f"🚀 Старт сканирования CSS файлов в: {root_dir}\n")

    css_files_found = 0
    for root, dirs, files in os.walk(root_dir):
        for file in files:
            if file.lower().endswith('.css'):
                css_files_found += 1
                full_path = os.path.join(root, file)
                process_css_file(full_path)

    if css_files_found == 0:
        print("CSS файлы вообще не найдены.")
    else:
        print("\n✅ Готово! Все файлы обработаны.")

if __name__ == "__main__":
    main()