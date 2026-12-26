const vscode = require('vscode');
const { transforms } = require('./tools.js');

function replaceSelection(transform) {
  return async () => {
    const editor = vscode.window.activeTextEditor;

    if (!editor || editor.document.languageId !== 'adblock' || editor.selection.isEmpty) {
      return;
    }

    const selectedText = editor.document.getText(editor.selection);
    await editor.edit((editBuilder) => editBuilder.replace(editor.selection, transform(selectedText)));
  };
}

function activate(context) {
  for (const [name, transform] of Object.entries(transforms)) {
    context.subscriptions.push(vscode.commands.registerCommand(`adblock.${name}`, replaceSelection(transform)));
  }
}

module.exports = { activate };
