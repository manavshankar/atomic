import React, { useRef, useEffect } from 'react';

interface ComponentPreviewProps {
  html: string;
  css: string;
  js?: string;
  parentClass : string;
}

const ComponentPreview: React.FC<ComponentPreviewProps> = ({ html, css, js, parentClass }) => {
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (previewRef.current) {
      // Create a shadow DOM if it doesn't exist already
      let shadowRoot = previewRef.current.shadowRoot;

      if (!shadowRoot) {
        shadowRoot = previewRef.current.attachShadow({ mode: 'open' });
      }

      // Clear the current content in shadowRoot
      shadowRoot.innerHTML = '';

      // Create a <style> element for the CSS and append it
      const style = document.createElement('style');
      style.textContent = css;  // Inject the CSS directly into the shadow DOM
      shadowRoot.appendChild(style);

      // Create a container for the HTML and append it
      const container = document.createElement('div');
      container.innerHTML = html;
      shadowRoot.appendChild(container);

      // Add JavaScript if provided
      if (js) {
        try {
          // Use Function constructor to safely execute JS
          const executeJs = new Function(js);
          executeJs();
        } catch (error) {
          console.error('Error executing component JavaScript:', error);
        }
      }
    }
  }, [html, css, js]);

  return (
    <div className={`${parentClass}`} ref={previewRef}></div>
  );
};

export default ComponentPreview;
