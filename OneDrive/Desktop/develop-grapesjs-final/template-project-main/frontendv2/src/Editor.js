import React, { useEffect, useState } from 'react';
import grapesjs from 'grapesjs';
import 'grapesjs/dist/css/grapes.min.css';
import gjsPresetWebpage from 'grapesjs-preset-webpage';
import axios from 'axios';

const Editor = () => {
  const [editor, setEditor] = useState(null);
  const [subdomain, setSubdomain] = useState('');

  useEffect(() => {
    const editorInstance = grapesjs.init({
      container: '#editor',
      plugins: [gjsPresetWebpage],
      pluginsOpts: {
        gjsPresetWebpage: {},
      },
      panels: {
        defaults: [
          {
            id: 'panel-devices',
            el: '.panel__devices',
            buttons: [{
              id: 'device-desktop',
              label: 'Desktop',
              command: 'set-device-desktop',
              active: true,
            }],
          },
          {
            id: 'panel-switcher',
            el: '.panel__switcher',
            buttons: [
              {
                id: 'show-js',
                label: 'JS',
                command: 'show-js',
                context: 'show-js',
              }
            ],
          }
        ]
      },
      assetManager: {
        upload: false,
        assets: []
      }
    });

    setEditor(editorInstance);
  }, []);

  const handlePublish = () => {
    if (editor) {
      if (!subdomain.trim()) {
        alert('Please enter a subdomain');
        return;
      }

      const html = editor.getHtml();
      const css = editor.getCss();
      const js = editor.getJs();
      const assets = editor.Assets.getAll().map(asset => ({
        url: asset.get('src'),
        type: asset.get('type')
      }));

      const htmlFile = new Blob([html], { type: 'text/html' });
      const cssFile = new Blob([css], { type: 'text/css' });
      const jsFile = new Blob([js], { type: 'application/javascript' });
      const assetsJson = new Blob([JSON.stringify(assets)], { type: 'application/json' });

      const formData = new FormData();
      formData.append('html', htmlFile, 'index.html');
      formData.append('css', cssFile, 'style.css');
      formData.append('javascript', jsFile, 'script.js');
      formData.append('assets', assetsJson, 'assets.json');
      formData.append('subdomain', subdomain.trim());

      const assetPromises = assets.map(async (asset) => {
        if (asset.url) {
          try {
            const response = await fetch(asset.url);
            const blob = await response.blob();
            const filename = asset.url.split('/').pop();
            formData.append('asset_files', blob, filename);
          } catch (error) {
            console.error('Error downloading asset:', error);
          }
        }
      });

      Promise.all(assetPromises).then(() => {
        axios
          .post('http://localhost:8000/api/publish-template', formData, {
            headers: {
              'Content-Type': 'multipart/form-data'
            }
          })
          .then((response) => {
            alert(response.data.message);
          })
          .catch((error) => {
            console.error('Error publishing template:', error);
            alert('Failed to publish template');
          });
      });
    }
  };

  const handleViewSite = async () => {
    try {
      const response = await axios.get('http://localhost:8000/dell');

      window.open(response.data.url, '_blank');
    } catch (error) {
      console.error('Error fetching site URL:', error);
      alert('Failed to fetch site URL');
    }
  };

  return (
    <div>
      <div id="editor" style={{ border: '1px solid #ddd', height: '500px' }}></div>
      
      <div style={{ marginTop: '10px' }}>
        <input
          type="text"
          value={subdomain}
          onChange={(e) => setSubdomain(e.target.value)}
          placeholder="Enter subdomain"
          style={{ marginRight: '10px', padding: '5px' }}
        />
        <button onClick={handlePublish}>
          Publish
        </button>
        <button onClick={handleViewSite} style={{ marginLeft: '10px' }}>
          View Published Site
        </button>
      </div>
    </div>
  );
};

export default Editor;
