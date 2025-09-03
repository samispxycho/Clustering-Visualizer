import React, { useState, useEffect, useRef } from 'react';
import * as d3 from 'd3';

const ClusterVisualizer = ({ algorithm, dataPoints, clusters, isRunning, settings }) => {
  const svgRef = useRef();
  const containerRef = useRef();
  const [dimensions, setDimensions] = useState({ width: 800, height: 500 });

  
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: 500 
        });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Color scale for clusters
  const colorScale = d3.scaleOrdinal(d3.schemeCategory10);

  useEffect(() => {
    if (!svgRef.current || !dimensions.width) return;

    const { width, height } = dimensions;
    const margin = { top: 20, right: 20, bottom: 30, left: 40 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    // Set SVG dimensions
    svg.attr("width", width)
       .attr("height", height)
       .attr("viewBox", `0 0 ${width} ${height}`);

    // Create scales
    const xScale = d3.scaleLinear()
      .domain([0, 10])
      .range([margin.left, width - margin.right]);

    const yScale = d3.scaleLinear()
      .domain([0, 10])
      .range([height - margin.bottom, margin.top]);

    // Draw axes
    svg.append("g")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(xScale).tickSizeOuter(0))
      .attr("stroke", "#888");

    svg.append("g")
      .attr("transform", `translate(${margin.left},0)`)
      .call(d3.axisLeft(yScale).tickSizeOuter(0))
      .attr("stroke", "#888");

    // Draw grid lines
    svg.append("g")
      .attr("class", "grid")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(xScale)
        .tickSize(-innerHeight)
        .tickFormat(""))
      .attr("stroke", "#eee");

    svg.append("g")
      .attr("class", "grid")
      .attr("transform", `translate(${margin.left},0)`)
      .call(d3.axisLeft(yScale)
        .tickSize(-innerWidth)
        .tickFormat(""))
      .attr("stroke", "#eee");

      

    // Draw data points
    if (dataPoints.length > 0) {
      svg.selectAll(".data-point")
        .data(dataPoints)
        .enter()
        .append("circle")
        .attr("class", "data-point")
        .attr("cx", d => xScale(d.x))
        .attr("cy", d => yScale(d.y))
        .attr("r", 5)
        .attr("fill", d => {
          if (d.cluster === undefined) return "#cccccc";
          if (algorithm === 'dbscan' && d.cluster === -1) return "#ff6b6b";
          return colorScale(d.cluster);
        })
        .attr("stroke", "#fff")
        .attr("stroke-width", 1);
    }

    // Draw centroids (for K-Means)
    if (algorithm === 'kmeans' && clusters.centroids) {
      svg.selectAll(".centroid")
        .data(clusters.centroids)
        .enter()
        .append("circle")
        .attr("class", "centroid")
        .attr("cx", (d,i) => xScale(d.x))
        .attr("cy", (d,i) => yScale(d.y))
        .attr("r", 10)
        .attr("fill", (d,i) => colorScale(i))
        .attr("stroke", "#fff")
        .attr("stroke-width", 2);
    }

    

  }, [dataPoints, clusters, isRunning, algorithm, settings, dimensions]);

  return (
    <div className="card">
      <h2 className="card-title">Visualization</h2>
      <div className="visualization-container" ref={containerRef}>
        <svg ref={svgRef}></svg>
      </div>
    </div>
  );
};

export default ClusterVisualizer;