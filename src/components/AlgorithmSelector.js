import React from 'react';

const AlgorithmSelector = ({ algorithm, setAlgorithm }) => {
  return (
    <div className="card">
      <h2 className="card-title">Select Algorithm</h2>
      <div className="algorithm-tabs">
        <button
          className={`btn ${algorithm === 'kmeans' ? 'btn-success' : ''}`}
          onClick={() => setAlgorithm('kmeans')}
        >
          K-Means Clustering
        </button>
        <button
          className={`btn ${algorithm === 'dbscan' ? 'btn-success' : ''}`}
          onClick={() => setAlgorithm('dbscan')}
        >
          DBSCAN Clustering
        </button>
      </div>
      <div className="algorithm-info">
        {algorithm === 'kmeans' ? (
          <p>
            K-Means groups data into K clusters by minimizing variance. 
            It's great for spherical clusters of similar size.
          </p>
        ) : (
          <p>
            DBSCAN finds dense regions of points separated by sparse regions. 
            It can find arbitrarily shaped clusters and identify outliers.
          </p>
        )}
      </div>
    </div>
  );
};

export default AlgorithmSelector;