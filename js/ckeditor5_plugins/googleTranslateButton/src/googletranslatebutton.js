import { Plugin } from 'ckeditor5/src/core.js';
import GoogleTranslateButtonUI from './googletranslatebuttonui.js';

export default class GoogleTranslateButton extends Plugin {
  static get requires() {
    return [GoogleTranslateButtonUI];
  }

  static get pluginName() {
    return 'GoogleTranslateButton';
  }
}
