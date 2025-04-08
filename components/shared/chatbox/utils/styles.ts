export const chatbotStyles = `
  .chatbot-responsive-width {
    width: 100%;
    height: calc(100vh - 40px) !important;
    height: calc(100svh - 40px) !important;
    max-height: 100vh !important;
    max-height: 100svh !important;
  }
  
  /* Default (large screens) */
  @media (min-width: 768px) {
    .chatbot-responsive-width {
      width: 480px;
    }
  }
  
  /* Specific breakpoints matching GrapesEditor */
  @media (max-width: 1554px) and (min-width: 1546px) {
    .chatbot-responsive-width {
      width: 480px;
    }
  }
  
  @media (max-width: 1545px) and (min-width: 1535px) {
    .chatbot-responsive-width {
      width: 480px;
    }
  }
  
  @media (max-width: 1534px) and (min-width: 1441px) {
    .chatbot-responsive-width {
      width: 480px;
    }
  }
  
  @media (max-width: 1440px) and (min-width: 1367px) {
    .chatbot-responsive-width {
      width: 480px;
    }
  }
  
  @media (max-width: 1368px) and (min-width: 1367px) {
    .chatbot-responsive-width {
      width: 480px;
    }
  }
  
  @media (max-width: 1366px) and (min-width: 1281px) {
    .chatbot-responsive-width {
      width: 480px;
    }
  }
  
  @media (max-width: 1280px) and (min-width: 1181px) {
    .chatbot-responsive-width {
      width: 480px;
    }
  }
  
  @media (max-width: 1180px) and (min-width: 1025px) {
    .chatbot-responsive-width {
      width: 480px;
    }
  }
  
  @media (max-width: 1024px) and (min-width: 913px) {
    .chatbot-responsive-width {
      width: 480px;
    }
  }
  
  @media (max-width: 912px) and (min-width: 821px) {
    .chatbot-responsive-width {
      width: 500px;
    }
  }
  
  @media (max-width: 820px) and (min-width: 769px) {
    .chatbot-responsive-width {
      width: 100%;
    }
  }
  
  @media (max-width: 768px) and (min-width: 441px) {
    .chatbot-responsive-width {
      width: 100%;
    }
  }
  
  @media (max-width: 440px) {
    .chatbot-responsive-width {
      width: 100%;
    }
  }
`;

export const injectChatbotStyles = () => {
  // Check if the styles are already injected
  if (!document.getElementById('chatbot-responsive-styles')) {
    const styleTag = document.createElement('style');
    styleTag.id = 'chatbot-responsive-styles';
    styleTag.innerHTML = chatbotStyles;
    document.head.appendChild(styleTag);
  }
}; 