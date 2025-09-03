import React, { useState, useEffect } from 'react';
import AlgorithmSelector from './components/AlgorithmSelector';
import ClusterVisualizer from './components/ClusterVisualizer';
import ControlsPanel from './components/ControlsPanel';
import DataGenerator from './components/DataGenerator';
import './styles/App.css';

function App() {
  const [algorithm, setAlgorithm] = useState('kmeans');
  const [dataPoints, setDataPoints] = useState([]);
  const [clusters, setClusters] = useState({ 
    centroids: [],
    points: []  // Stores points with cluster assignments
  });
  const [isRunning, setIsRunning] = useState(false);
  const [settings, setSettings] = useState({
    k: 3,
    epsilon: 1,
    minPoints: 3,
    pointCount: 100,
    speed: 50
  });

  // Reset clusters when algorithm changes
  useEffect(() => {
    setClusters({ centroids: [], points: [] });
  }, [algorithm]);

  // Points to display - uses clustered points if available
  const getPointsToDisplay = () => {
    // If we have clustered points, use them
    if (clusters.points && clusters.points.length > 0) {
      return clusters.points;
    }
    // If we have centroids but no points (initial state), use dataPoints with no clusters
    if (clusters.centroids && clusters.centroids.length > 0) {
      return dataPoints.map(p => ({ ...p, cluster: undefined }));
    }
    // Default case
    return dataPoints;
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>ML Algorithm Visualizer</h1>
        <p>Explore how K-Means and DBSCAN clustering algorithms work</p>
      </header>

      <div className="app-container">
        <AlgorithmSelector
          algorithm={algorithm}
          setAlgorithm={setAlgorithm}
        />

        <div className="visualization-area">
          <ClusterVisualizer
            algorithm={algorithm}
            dataPoints={getPointsToDisplay()}
            clusters={clusters}
            isRunning={isRunning}
            settings={settings}
          />

          <div className="control-panels">
            <DataGenerator
              setDataPoints={setDataPoints}
              setClusters={setClusters}
              settings={settings}
              setSettings={setSettings}
            />

            <ControlsPanel
              algorithm={algorithm}
              settings={settings}
              setSettings={setSettings}
              isRunning={isRunning}
              setIsRunning={setIsRunning}
              dataPoints={dataPoints}
              clusters={clusters}
              setClusters={setClusters}
            />
          </div>
        </div>
      </div>

      <footer className="app-footer">
        <p>Interactive ML Algorithm Visualization Tool</p>
      </footer>
    </div>
  );
}

export default App;