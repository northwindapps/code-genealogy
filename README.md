# 🐾 Code Genealogy (CodeZoo)

### *Turn your source code history into a living animal kingdom.*

**Code Genealogy** is a VS Code extension that unearths the "birth" of every class and method in your project. Using Git archaeology, it identifies the original creator and the date of birth for each code symbol, assigning each a unique animal guardian from a set of 70+ icons.

---

## ✨ Key Features

*   **Original Author Tracking**: Unlike `git blame` which shows the last person to touch a line, Code Genealogy finds the **original creator** who first committed the function.
*   **Animal Guardians**: Every function and class is assigned a unique animal icon (Whale, Rhinoceros, Insect, etc.) based on its name.
*   **Project Timeline**: A dedicated sidebar view that sorts your entire project's architecture by "Date of Birth."
*   **HTML History Book**: Generate a beautiful, sharable HTML report of your project's evolution.

---

## 🚀 How It Works

The tool performs a deep scan of your Git history using the `-L` (line log) evolution analysis:

1.  **Scan**: It identifies all `func` and `class` definitions in your Swift/Source files.
2.  **Archaeology**: It runs `git log -L` to find the very first time that specific block of code appeared in your repository.
3.  **Assign**: It hashes the symbol name to consistently assign one of 70+ animal icons.
4.  **Visualize**: It populates your VS Code sidebar with a chronological "Family Tree" of your code.

---

## 🛠 Installation

### Prerequisites
*   **Git** installed and initialized in your project.
*   **Python 3.x** (for the initial history extraction).
*   **Node.js & npm** (for the VS Code extension).

### Setup
1. Clone this repository.
2. Run the extraction script in your project root:
   ```bash
   python extract_all_history.py
   ```
3. Open the folder in VS Code and press `F5` to launch the extension.

---

## 📂 Project Structure
*   `/src`: TypeScript source for the VS Code Extension.
*   `/media/Animals_png_small`: The library of 70 animal icons.
*   `extract_all_history.py`: The Python engine that performs the Git archaeology.

---

## 🤝 Contributing
Contributions are welcome! Whether it's adding support for new languages (Java, Python, Kotlin, etc.) or adding new icon sets, feel free to fork and submit a Pull Request.

---

## 📝 License
MIT
