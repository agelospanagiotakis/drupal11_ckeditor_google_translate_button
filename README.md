# Google Translate Button

Adds a Google Translate button to the CKEditor 5 toolbar in Drupal 11.

## Requirements

- Drupal 11
- CKEditor 5 module (core)
- Node.js (for building the plugin)

## Installation

1. Place this module in `docroot/web/modules/custom/epragma_google_translate_button/`.
2. Enable the module:
   ```bash
   make drush "pm:enable epragma_google_translate_button -y"
   ```
3. Clear caches:
   ```bash
   make drush cr
   ```
4. Go to **Text formats and editors** (`/admin/config/content/formats`) and add the **Google Translate** button to the toolbar of the desired format.
for example go to 
/admin/config/content/formats/manage/full_html 

## Building the plugin

The CKEditor 5 plugin is bundled with webpack using Drupal core's CKEditor 5 DLL.

```bash
cd docroot/web/modules/custom/epragma_google_translate_button
npm install
node build.js
```

This produces `js/build/googleTranslateButton.js`.

## Project structure

```
epragma_google_translate_button/
  epragma_google_translate_button.info.yml
  epragma_google_translate_button.ckeditor5.yml
  epragma_google_translate_button.libraries.yml
  build.js
  webpack.config.js
  package.json
  js/
    build/
      googleTranslateButton.js
    ckeditor5_plugins/
      googleTranslateButton/
        src/
          index.js
          googletranslatebutton.js
          googletranslatebuttonui.js
          googletranslatebuttonediting.js
        icons/
          google-translate.svg
  css/
    google_translate_button.css
    google_translate_button.admin.css
```

## Credits

Developed by [Angelos Panagiotakis](mailto:agelospanagiotakis@gmail.com)  
Website: [www.e-pragma.gr](https://www.e-pragma.gr)

## License

MIT
