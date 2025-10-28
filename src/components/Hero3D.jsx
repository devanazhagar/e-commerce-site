import React from 'react';
import { SplineScene, ScenePresets } from './SplineSceneManager';

export default function Hero3D({ sceneUrl, className = "" }) {
  // Use provided scene URL or default orbital scene
  const splineSceneUrl = sceneUrl || 'https://prod.spline.design/6Wq1QVXkY8QdLQaE/scene.splinecode';

  return (
    <SplineScene
      sceneUrl={splineSceneUrl}
      className={className}
      style={{
        pointerEvents: 'none',
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%'
      }}
      onLoad={(spline) => {
        console.log('Hero 3D scene loaded:', spline);
        // You can add custom interactions here
        // spline.emitEvent('heroAnimation');
      }}
    />
  );
}