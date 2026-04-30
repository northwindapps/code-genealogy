"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = void 0;
const vscode = __importStar(require("vscode"));
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
function activate(context) {
    // TreeDataProviderを登録
    const animalProvider = new AnimalHistoryProvider(context);
    vscode.window.registerTreeDataProvider('animalHistoryView', animalProvider);
    // リフレッシュコマンドの登録
    vscode.commands.registerCommand('code-genealogy.refreshEntry', () => {
        animalProvider.refresh();
    });
}
exports.activate = activate;
class AnimalHistoryProvider {
    constructor(context) {
        this.context = context;
        this._onDidChangeTreeData = new vscode.EventEmitter();
        this.onDidChangeTreeData = this._onDidChangeTreeData.event;
    }
    refresh() {
        this._onDidChangeTreeData.fire();
    }
    getTreeItem(element) {
        return element;
    }
    getChildren() {
        // Pythonが生成したJSONファイルのパス（拡張機能のルートにある想定）
        // 開発時は絶対パスで指定すると確実です
        const jsonPath = path.join(this.context.extensionPath, 'history_with_icons.json');
        if (!fs.existsSync(jsonPath)) {
            vscode.window.showErrorMessage('history_with_icons.json が見つかりません。Pythonスクリプトを実行してください。');
            return Promise.resolve([]);
        }
        const data = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
        const items = data.map((item) => {
            return new HistoryItem(item.symbol, item.date, item.author, item.icon, // 例: "Whale.png"
            this.context.extensionPath);
        });
        return Promise.resolve(items);
    }
}
class HistoryItem extends vscode.TreeItem {
    constructor(label, date, author, iconName, extensionPath) {
        super(label, vscode.TreeItemCollapsibleState.None);
        this.label = label;
        this.date = date;
        this.author = author;
        this.iconName = iconName;
        this.extensionPath = extensionPath;
        // 説明文に日付と作者を表示
        this.description = `${date} by ${author}`;
        // アイコンの設定 (media/Animals_png_small/ 内の画像)
        this.iconPath = vscode.Uri.file(path.join(this.extensionPath, 'media', 'Animals_png_small', iconName));
        // ツールチップ（マウスホバー時）
        this.tooltip = `Created on ${date} by ${author}`;
    }
}
//# sourceMappingURL=extension.js.map