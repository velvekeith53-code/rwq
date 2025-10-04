import React, { useState, useEffect } from 'react';
import './PWAPrompt.css';

const PWAPrompt = () => {
  const [showPrompt, setShowPrompt] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    // 检查是否在独立模式下运行
    const isInStandaloneMode = () =>
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone ||
      document.referrer.includes('android-app://');

    setIsStandalone(isInStandaloneMode());
    
    // 检查iOS设备
    const userAgent = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(userAgent));

    // 检查是否已显示过提示
    const hasShownPrompt = localStorage.getItem('pwaPromptShown');
    
    // 如果不是独立模式且未显示过提示，则显示提示
    if (!isInStandaloneMode() && !hasShownPrompt) {
      setTimeout(() => {
        setShowPrompt(true);
      }, 3000); // 3秒后显示
    }
  }, []);

  const handleInstall = () => {
    // 触发PWA安装流程
    if (window.deferredPrompt) {
      window.deferredPrompt.prompt();
      window.deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
          console.log('用户接受了PWA安装提示');
        }
        window.deferredPrompt = null;
      });
    }
    
    // 标记为已显示
    localStorage.setItem('pwaPromptShown', 'true');
    setShowPrompt(false);
  };

  const handleDismiss = () => {
    localStorage.setItem('pwaPromptShown', 'true');
    setShowPrompt(false);
  };

  if (isStandalone || !showPrompt) {
    return null;
  }

  return (
    <div className="pwa-prompt-overlay">
      <div className="pwa-prompt">
        <div className="pwa-prompt-header">
          <h3>📱 安装应用</h3>
          <button className="pwa-close-btn" onClick={handleDismiss}>×</button>
        </div>
        
        <div className="pwa-prompt-content">
          <p>将AI-RWA平台安装到您的设备上，享受更快的加载速度和离线访问功能。</p>
          
          {isIOS ? (
            <div className="ios-instructions">
              <p><strong>iOS用户：</strong></p>
              <ol>
                <li>点击分享按钮 <span style={{margin: '0 5px'}}>⎋</span></li>
                <li>选择"添加到主屏幕"</li>
                <li>点击"添加"完成安装</li>
              </ol>
            </div>
          ) : (
            <div className="android-instructions">
              <p><strong>Android/桌面用户：</strong></p>
              <p>点击下方按钮安装应用</p>
            </div>
          )}
        </div>
        
        <div className="pwa-prompt-actions">
          {!isIOS && (
            <button className="pwa-install-btn" onClick={handleInstall}>
              安装应用
            </button>
          )}
          <button className="pwa-dismiss-btn" onClick={handleDismiss}>
            稍后再说
          </button>
        </div>
      </div>
    </div>
  );
};

export default PWAPrompt;