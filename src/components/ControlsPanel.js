

import React, { useState, useEffect } from 'react';

const ControlsPanel = ({
  algorithm,
  settings,
  setSettings,
  isRunning,
  setIsRunning,
  dataPoints,
  clusters,
  setClusters
}) => {
  const [step, setStep] = useState(0);
  const [maxSteps, setMaxSteps] = useState(10);

  const handleSettingChange = (e) => {
    const { name, value } = e.target;
    setSettings(prev => ({
      ...prev,
      [name]: parseInt(value)
    }));
  };

  const runAlgorithm = () => {
    if (dataPoints.length === 0) return;
    
    setIsRunning(true);
    setStep(0);
    setMaxSteps(algorithm === 'kmeans' ? 10 : 1);
  };

  const stopAlgorithm = () => {
    setIsRunning(false);
  };

const updateClusters = () => {
  // k means
  if (algorithm === 'kmeans') {
    const k = settings.k;
    
    if (step === 0 || !clusters.centroids || clusters.centroids.length === 0) {
      const centroids = [];
      for (let i = 0; i < k; i++) {
        centroids.push({
          x: Math.random() * 8 + 1,
          y: Math.random() * 8 + 1,
        });
      }
      setClusters({ centroids });
      return;
    }
    
    const newPoints = dataPoints.map(point => {
      let minDist = Infinity;
      let cluster = 0;
      
      clusters.centroids.forEach((centroid, i) => {
        const dist = Math.sqrt(
          Math.pow(point.x - centroid.x, 2) + 
          Math.pow(point.y - centroid.y, 2)
        );
        if (dist < minDist) {
          minDist = dist;
          cluster = i;
        }
      });
      
      return { 
        ...point, 
        cluster: cluster  
      };
    });
    
    const newCentroids = [];
    for (let i = 0; i < k; i++) {
      const clusterPoints = newPoints.filter(p => p.cluster === i);
      if (clusterPoints.length > 0) {
        const avgX = clusterPoints.reduce((sum, p) => sum + p.x, 0) / clusterPoints.length;
        const avgY = clusterPoints.reduce((sum, p) => sum + p.y, 0) / clusterPoints.length;
        newCentroids.push({ x: avgX, y: avgY });
      } else {
        newCentroids.push(clusters.centroids[i]);
      }
    }
    
    
    setClusters({ 
      centroids: newCentroids,
      points: newPoints  
    });
  } else {
    //dbscan ko implement
      const { epsilon, minPoints } = settings;
      const visited = new Array(dataPoints.length).fill(false);
      const clusterAssignments = new Array(dataPoints.length).fill(-1);
      let clusterId = 0;

      function regionQuery(pointIdx) {
        const neighbors = [];
        const point = dataPoints[pointIdx];
        
        for (let i = 0; i < dataPoints.length; i++) {
          if (i === pointIdx) continue;
          const other = dataPoints[i];
          const dist = Math.sqrt(
            Math.pow(point.x - other.x, 2) + 
            Math.pow(point.y - other.y, 2)
          );
          if (dist <= epsilon) {
            neighbors.push(i);
          }
        }
        return neighbors;
      }

      function expandCluster(pointIdx, neighbors, clusterId) {
        clusterAssignments[pointIdx] = clusterId;
        
        for (let i = 0; i < neighbors.length; i++) {
          const neighborIdx = neighbors[i];
          
          if (!visited[neighborIdx]) {
            visited[neighborIdx] = true;
            const newNeighbors = regionQuery(neighborIdx);
            
            if (newNeighbors.length >= minPoints) {
              neighbors = neighbors.concat(newNeighbors);
            }
          }
          
          if (clusterAssignments[neighborIdx] === -1) {
            clusterAssignments[neighborIdx] = clusterId;
          }
        }
      }

      for (let i = 0; i < dataPoints.length; i++) {
        if (!visited[i]) {
          visited[i] = true;
          const neighbors = regionQuery(i);
          
          if (neighbors.length < minPoints) {
            clusterAssignments[i] = -1; // Noise
          } else {
            expandCluster(i, neighbors, clusterId);
            clusterId++;
          }
        }
      }

      const clusteredPoints = dataPoints.map((point, i) => ({
        ...point,
        cluster: clusterAssignments[i]
      }));
      
      setClusters({ points: clusteredPoints });
    }
  };

  const stepAlgorithm = () => {
    if (step >= maxSteps) {
      setIsRunning(false);
      return;
    }
    setStep(prev => prev + 1);
    updateClusters();
  };

  useEffect(() => {
    if (isRunning) {
      const timer = setTimeout(stepAlgorithm, 1000 - settings.speed * 9);
      return () => clearTimeout(timer);
    }
  }, [isRunning, step]);

  return (
    <div className="card">
      <h2 className="card-title">Algorithm Controls</h2>
      
      <div className="form-group">
        <label className="form-label">
          Speed: 
          <input
            type="range"
            name="speed"
            min="0"
            max="100"
            value={settings.speed}
            onChange={handleSettingChange}
            className="range-control"
          />
          <span className="range-value">{settings.speed}</span>
        </label>
      </div>
      
      {algorithm === 'kmeans' ? (
        <div className="form-group">
          <label className="form-label">
            Number of clusters (K):
            <input
              type="number"
              name="k"
              min="1"
              max="10"
              value={settings.k}
              onChange={handleSettingChange}
              className="form-control"
              disabled={isRunning}
            />
          </label>
        </div>
      ) : (
        <>
          <div className="form-group">
            <label className="form-label">
              Epsilon (ε):
              <input
                type="number"
                name="epsilon"
                min="0.1"
                max="5"
                step="0.1"
                value={settings.epsilon}
                onChange={handleSettingChange}
                className="form-control"
                disabled={isRunning}
              />
            </label>
          </div>
          <div className="form-group">
            <label className="form-label">
              Minimum Points:
              <input
                type="number"
                name="minPoints"
                min="1"
                max="20"
                value={settings.minPoints}
                onChange={handleSettingChange}
                className="form-control"
                disabled={isRunning}
              />
            </label>
          </div>
        </>
      )}
      
      <div className="algorithm-progress">
        {isRunning && (
          <p>Step {step} of {maxSteps}</p>
        )}
      </div>
      
      <div className="algorithm-actions">
        {!isRunning ? (
          <button 
            className="btn btn-success" 
            onClick={runAlgorithm}
            disabled={dataPoints.length === 0}
          >
            Run Algorithm
          </button>
        ) : (
          <button 
            className="btn btn-danger" 
            onClick={stopAlgorithm}
          >
            Stop
          </button>
        )}
        
        <button 
          className="btn" 
          onClick={stepAlgorithm}
          disabled={!isRunning || dataPoints.length === 0}
        >
          Step
        </button>
      </div>
    </div>
  );
};

export default ControlsPanel;