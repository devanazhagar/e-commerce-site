import React, { createContext, useContext, useState, useEffect } from 'react';
import Spline from '@splinetool/react-spline';

// Context for managing Spline scenes across the app
const SplineContext = createContext();

export const useSpline = () => {
  const context = useContext(SplineContext);
  if (!context) {
    throw new Error('useSpline must be used within a SplineProvider');
  }
  return context;
};

export const SplineProvider = ({ children }) => {
  const [currentScene, setCurrentScene] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [splineApp, setSplineApp] = useState(null);

  const loadScene = (sceneUrl) => {
    setCurrentScene(sceneUrl);
    setIsLoaded(false);
  };

  const handleSplineLoad = (spline) => {
    setSplineApp(spline);
    setIsLoaded(true);

    // Trigger any initial animations or events
    setTimeout(() => {
      // You can trigger events here
      // spline.emitEvent('sceneStart');
    }, 1000);
  };

  const triggerEvent = (eventName, data = {}) => {
    if (splineApp) {
      splineApp.emitEvent(eventName, data);
    }
  };

  const findObject = (objectName) => {
    if (splineApp) {
      return splineApp.findObjectByName(objectName);
    }
    return null;
  };

  const value = {
    currentScene,
    isLoaded,
    splineApp,
    loadScene,
    triggerEvent,
    findObject,
  };

  return (
    <SplineContext.Provider value={value}>
      {children}
    </SplineContext.Provider>
  );
};

// Individual Spline Scene Component
export const SplineScene = ({
  sceneUrl,
  className = "",
  style = {},
  onLoad,
  onError,
  fallback = null
}) => {
  const [loadError, setLoadError] = useState(false);

  const handleLoad = (spline) => {
    setLoadError(false);
    if (onLoad) onLoad(spline);
  };

  const handleError = (error) => {
    console.error('Spline loading error:', error);
    setLoadError(true);
    if (onError) onError(error);
  };

  // Show fallback if there's an error and fallback is provided
  if (loadError && fallback) {
    return fallback;
  }

  return (
    <div className={`spline-container ${className}`} style={style}>
      <Spline
        scene={sceneUrl}
        onLoad={handleLoad}
        onError={handleError}
        style={{
          width: '100%',
          height: '100%',
          ...style
        }}
      />
    </div>
  );
};

// Pre-configured scenes for easy use
export const SplineScenes = {
  // Default orbital scene (you'll replace this with your actual Spline URL)
  ORBITAL: 'https://prod.spline.design/6Wq1QVXkY8QdLQaE/scene.splinecode',

  // Add your custom scene URLs here
  HERO: 'YOUR_HERO_SCENE_URL',
  PRODUCT_SHOWCASE: 'YOUR_PRODUCT_SCENE_URL',
  BACKGROUND: 'YOUR_BACKGROUND_SCENE_URL',
};

// Scene configuration presets
export const ScenePresets = {
  HERO: {
    className: "absolute inset-0 w-full h-full pointer-events-none",
    style: { pointerEvents: 'none' }
  },

  FULLSCREEN: {
    className: "w-full h-screen",
    style: { position: 'fixed', top: 0, left: 0, zIndex: -1 }
  },

  INLINE: {
    className: "w-full h-96 rounded-lg overflow-hidden",
    style: { borderRadius: '0.5rem' }
  }
};

export default SplineScene;





