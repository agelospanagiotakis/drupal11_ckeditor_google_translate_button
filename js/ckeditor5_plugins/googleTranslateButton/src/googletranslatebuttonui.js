import { Plugin } from 'ckeditor5/src/core.js';
import { ButtonView } from 'ckeditor5/src/ui.js';
import icon from '../icons/google-translate.svg';

export default class GoogleTranslateButtonUI extends Plugin {
  init() {
    const editor = this.editor;

    editor.ui.componentFactory.add('googleTranslateButton', (locale) => {
      const buttonView = new ButtonView(locale);

      buttonView.set({
        label: editor.t('Google Translate'),
        icon: icon,
        tooltip: true,
      });

      this.listenTo(buttonView, 'execute', () => {
        this._translateSelection(editor);
      });

      return buttonView;
    });
  }

  _translateSelection(editor) {
    const selectedText = window.getSelection().toString().trim();
    const textToTranslate = selectedText || editor.getData();

    if (textToTranslate) {
      const encodedText = encodeURIComponent(textToTranslate);
      const url = `https://translate.google.com/?sl=auto&tl=en&text=${encodedText}`;
      window.open(url, '_blank');
    } else {
      window.open('https://translate.google.com', '_blank');
    }
  }
}
