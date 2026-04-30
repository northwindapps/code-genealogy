import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';

export function activate(context: vscode.ExtensionContext) {
    // TreeDataProviderを登録
    const animalProvider = new AnimalHistoryProvider(context);
    vscode.window.registerTreeDataProvider('animalHistoryView', animalProvider);

    // リフレッシュコマンドの登録
    vscode.commands.registerCommand('code-genealogy.refreshEntry', () => {
        animalProvider.refresh();
    });
}

class AnimalHistoryProvider implements vscode.TreeDataProvider<HistoryItem> {
    private _onDidChangeTreeData: vscode.EventEmitter<HistoryItem | undefined | void> = new vscode.EventEmitter<HistoryItem | undefined | void>();
    readonly onDidChangeTreeData: vscode.Event<HistoryItem | undefined | void> = this._onDidChangeTreeData.event;

    constructor(private context: vscode.ExtensionContext) {}

    refresh(): void {
        this._onDidChangeTreeData.fire();
    }

    getTreeItem(element: HistoryItem): vscode.TreeItem {
        return element;
    }

    getChildren(): Thenable<HistoryItem[]> {
        // Pythonが生成したJSONファイルのパス（拡張機能のルートにある想定）
        // 開発時は絶対パスで指定すると確実です
        const jsonPath = path.join(this.context.extensionPath, 'history_with_icons.json');

        if (!fs.existsSync(jsonPath)) {
            vscode.window.showErrorMessage('history_with_icons.json が見つかりません。Pythonスクリプトを実行してください。');
            return Promise.resolve([]);
        }

        const data = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
        
        const items = data.map((item: any) => {
            return new HistoryItem(
                item.symbol,
                item.date,
                item.author,
                item.icon, // 例: "Whale.png"
                this.context.extensionPath
            );
        });

        return Promise.resolve(items);
    }
}

class HistoryItem extends vscode.TreeItem {
    constructor(
        public readonly label: string,
        private date: string,
        private author: string,
        private iconName: string,
        private extensionPath: string
    ) {
        super(label, vscode.TreeItemCollapsibleState.None);

        // 説明文に日付と作者を表示
        this.description = `${date} by ${author}`;
        
        // アイコンの設定 (media/Animals_png_small/ 内の画像)
        this.iconPath = vscode.Uri.file(
            path.join(this.extensionPath, 'media', 'Animals_png_small', iconName)
        );

        // ツールチップ（マウスホバー時）
        this.tooltip = `Created on ${date} by ${author}`;
    }
}
