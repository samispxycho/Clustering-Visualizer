import React from 'react';

const DataGenerator = ({ setDataPoints, setClusters, settings, setSettings }) => {
  const generateRandomData = () => {
    const points = [];
    const clusters = 3; // Generate 3 distinct clusters
    
    for (let i = 0; i < settings.pointCount; i++) {
      // Determine which cluster this point belongs to
      const cluster = Math.floor(Math.random() * clusters);
      let x, y;
      
      switch (cluster) {
        case 0:
          x = 2 + Math.random() * 2;
          y = 2 + Math.random() * 2;
          break;
        case 1:
          x = 6 + Math.random() * 2;
          y = 6 + Math.random() * 2;
          break;
        case 2:
          x = 3 + Math.random() * 4;
          y = 3 + Math.random() * 4;
          break;
        default:
          x = Math.random() * 8 + 1;
          y = Math.random() * 8 + 1;
      }
      
      // Add some nuse
      x += (Math.random() - 0.5) * 1.5;
      y += (Math.random() - 0.5) * 1.5;
      
      // Keep points within bounds
      x = Math.max(0.5, Math.min(9.5, x));
      y = Math.max(0.5, Math.min(9.5, y));
      
      points.push({ x, y });
    }
    
    setDataPoints(points);
    setClusters({});
  };

  const generateNoisyData = () => {
    const points = [];
    
    for (let i = 0; i < settings.pointCount; i++) {
      points.push({
        x: Math.random() * 9 + 0.5,
        y: Math.random() * 9 + 0.5
      });
    }
    
    setDataPoints(points);
    setClusters({});
  };

  const generateSpiralData = () => {
    const points = [];
    const arms = 3;
    const pointsPerArm = Math.floor(settings.pointCount / arms);
    
    for (let i = 0; i < arms; i++) {
      const angleOffset = (i * 2 * Math.PI) / arms;
      
      for (let j = 0; j < pointsPerArm; j++) {
        const t = j / pointsPerArm * 2 * Math.PI;
        const r = 0.5 + (j / pointsPerArm) * 4;
        
        const x = 5 + r * Math.cos(t + angleOffset) + (Math.random() - 0.5) * 0.5;
        const y = 5 + r * Math.sin(t + angleOffset) + (Math.random() - 0.5) * 0.5;
        
        points.push({ x, y });
      }
    }
    
    // Add some noise points
    for (let i = 0; i < settings.pointCount - pointsPerArm * arms; i++) {
      points.push({
        x: Math.random() * 9 + 0.5,
        y: Math.random() * 9 + 0.5
      });
    }
    
    setDataPoints(points);
    setClusters({});
  };

  return (
    <div className="card">
      <h2 className="card-title">Data Generator</h2>
      
      <div className="form-group">
        <label className="form-label">
          Number of Points:
          <input
            type="range"
            name="pointCount"
            min="10"
            max="500"
            value={settings.pointCount}
            onChange={(e) => {
              setSettings(prev => ({
                ...prev,
                pointCount: parseInt(e.target.value)
              }));
            }}
            className="range-control"
          />
          <span className="range-value">{settings.pointCount}</span>
        </label>
      </div>
      
      <div className="data-actions">
        <button className="btn" onClick={generateRandomData}>
          Generate Random Clusters
        </button>
        <button className="btn" onClick={generateSpiralData}>
          Generate Spiral Pattern
        </button>
        <button className="btn" onClick={generateNoisyData}>
          Generate Uniform Noise
        </button>
      </div>
    </div>
  );
};

export default DataGenerator;