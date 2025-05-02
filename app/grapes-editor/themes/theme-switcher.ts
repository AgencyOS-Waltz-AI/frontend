export const initThemeSwitcher = () => {
    const setDarkTheme = () => {
      document.documentElement.classList.add('dark-theme');
      document.documentElement.classList.remove('light-theme');
      localStorage.setItem('theme', 'dark');
    };
    
    const setLightTheme = () => {
      document.documentElement.classList.add('light-theme');
      document.documentElement.classList.remove('dark-theme');
      localStorage.setItem('theme', 'light');
    };
    
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'dark') setDarkTheme();
    else setLightTheme();
    
    document.head.insertAdjacentHTML('beforeend', `
    <style>
        .dark-theme .gjs-one-bg { background-color: #1E1E1E; }
        .dark-theme .gjs-two-color { color: #DDD; }
        .dark-theme .gjs-three-bg { background-color: #2C2C2C; }
        .dark-theme .gjs-four-color,
        .dark-theme .gjs-four-color-h:hover { color: #FFF; }
        
        .light-theme .gjs-one-bg { background-color: #f8f8f8; }
        .light-theme .gjs-two-color { color: #333; }
        .light-theme .gjs-three-bg { background-color: #eee; }
        .light-theme .gjs-four-color,
        .light-theme .gjs-four-color-h:hover { color: #333; }
        
        .theme-toggle {
          position: fixed;
          bottom: 20px;
          right: 20px;
          z-index: 100;
          background: #444;
          color: white;
          border: none;
          padding: 8px 15px;
          border-radius: 4px;
          cursor: pointer;
        }

        .gjs-block-category .gjs-title,
        .gjs-block-category .gjs-block-label {
            font-weight: 600 !important;
            font-size: 15px !important;
        }
        
        .gjs-block-category.gjs-open .gjs-title {
            background-color: rgba(0,0,0,0.1) !important;
        }
        
        /* Make buttons more visible */
        .gjs-pn-btn {
            font-weight: bold !important;
        }
    </style>
    `);
    
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'theme-toggle';
    toggleBtn.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
    toggleBtn.onclick = () => {
      if (document.documentElement.classList.contains('dark-theme')) {
        setLightTheme();
        toggleBtn.textContent = '🌙';
      } else {
        setDarkTheme();
        toggleBtn.textContent = '☀️';
      }
    };
    document.body.appendChild(toggleBtn);
  };