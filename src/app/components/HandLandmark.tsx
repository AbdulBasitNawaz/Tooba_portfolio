"use client";

import React, { useState } from "react";
import styles from "./HandLandmark.module.css";

interface Landmark {
  id: number;
  name: string;
  shortName: string;
  description: string;
  x: number;
  y: number;
}

interface LandmarkGroup {
  name: string;
  color: string;
  ids: number[];
  description: string;
}

export default function HandLandmark() {
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);
  const [hoveredGroup, setHoveredGroup] = useState<string | null>(null);

  // 21-point coordinates mapped to a 400x500 canvas
  const landmarks: Landmark[] = [
    { id: 0, name: "Wrist", shortName: "Wrist", description: "Base of the palm, anchor point for the hand coordinate system.", x: 200, y: 440 },
    
    { id: 1, name: "Thumb Carpometacarpal Joint (CMC)", shortName: "Thumb CMC", description: "Joint connecting thumb to wrist, facilitating rotation and opposition.", x: 140, y: 400 },
    { id: 2, name: "Thumb Metacarpophalangeal Joint (MCP)", shortName: "Thumb MCP", description: "Base knuckle of the thumb, allowing flexion and extension.", x: 90, y: 345 },
    { id: 3, name: "Thumb Interphalangeal Joint (IP)", shortName: "Thumb IP", description: "Middle joint of the thumb, controlling thumb flexion.", x: 60, y: 290 },
    { id: 4, name: "Thumb Tip", shortName: "Thumb Tip", description: "Terminal endpoint of the thumb, critical for pinch gesture analysis.", x: 45, y: 245 },
    
    { id: 5, name: "Index Metacarpophalangeal Joint (MCP)", shortName: "Index MCP", description: "Knuckle joint of the index finger.", x: 140, y: 260 },
    { id: 6, name: "Index Proximal Interphalangeal Joint (PIP)", shortName: "Index PIP", description: "Middle joint of the index finger.", x: 120, y: 190 },
    { id: 7, name: "Index Distal Interphalangeal Joint (DIP)", shortName: "Index DIP", description: "Top joint of the index finger, near the nail.", x: 110, y: 140 },
    { id: 8, name: "Index Tip", shortName: "Index Tip", description: "Fingertip of the index finger, primary contact point.", x: 100, y: 95 },
    
    { id: 9, name: "Middle Metacarpophalangeal Joint (MCP)", shortName: "Middle MCP", description: "Knuckle joint of the middle finger.", x: 200, y: 245 },
    { id: 10, name: "Middle Proximal Interphalangeal Joint (PIP)", shortName: "Middle PIP", description: "Middle joint of the middle finger.", x: 200, y: 170 },
    { id: 11, name: "Middle Distal Interphalangeal Joint (DIP)", shortName: "Middle DIP", description: "Top joint of the middle finger.", x: 200, y: 115 },
    { id: 12, name: "Middle Tip", shortName: "Middle Tip", description: "Fingertip of the middle finger, longest extremity.", x: 200, y: 70 },
    
    { id: 13, name: "Ring Metacarpophalangeal Joint (MCP)", shortName: "Ring MCP", description: "Knuckle joint of the ring finger.", x: 260, y: 260 },
    { id: 14, name: "Ring Proximal Interphalangeal Joint (PIP)", shortName: "Ring PIP", description: "Middle joint of the ring finger.", x: 275, y: 185 },
    { id: 15, name: "Ring Distal Interphalangeal Joint (DIP)", shortName: "Ring DIP", description: "Top joint of the ring finger.", x: 285, y: 135 },
    { id: 16, name: "Ring Tip", shortName: "Ring Tip", description: "Fingertip of the ring finger.", x: 295, y: 95 },
    
    { id: 17, name: "Pinky Metacarpophalangeal Joint (MCP)", shortName: "Pinky MCP", description: "Knuckle joint of the little finger.", x: 310, y: 290 },
    { id: 18, name: "Pinky Proximal Interphalangeal Joint (PIP)", shortName: "Pinky PIP", description: "Middle joint of the little finger.", x: 330, y: 230 },
    { id: 19, name: "Pinky Distal Interphalangeal Joint (DIP)", shortName: "Pinky DIP", description: "Top joint of the little finger.", x: 342, y: 185 },
    { id: 20, name: "Pinky Tip", shortName: "Pinky Tip", description: "Fingertip of the little finger.", x: 355, y: 145 },
  ];

  const groups: LandmarkGroup[] = [
    { name: "Palm & Wrist", color: "#442B49", ids: [0], description: "Root anchor of the hand coordinates." },
    { name: "Thumb Group", color: "#BA7D82", ids: [1, 2, 3, 4], description: "Points 1-4: Controls abduction, extension, and opposability." },
    { name: "Index Finger", color: "#6F61B7", ids: [5, 6, 7, 8], description: "Points 5-8: Used for pointing, clicking, and picking." },
    { name: "Middle Finger", color: "#6F61B7", ids: [9, 10, 11, 12], description: "Points 9-12: The central finger axis, essential for pose scaling." },
    { name: "Ring Finger", color: "#6F61B7", ids: [13, 14, 15, 16], description: "Points 13-16: Works in tandem with middle and little fingers." },
    { name: "Pinky Finger", color: "#6F61B7", ids: [17, 18, 19, 20], description: "Points 17-20: Mapped for edge-of-hand definition and grip gestures." },
  ];

  // Connections (bones)
  const connections = [
    [0, 1], [1, 2], [2, 3], [3, 4], // Thumb
    [0, 5], [5, 6], [6, 7], [7, 8], // Index
    [0, 9], [9, 10], [10, 11], [11, 12], // Middle
    [0, 13], [13, 14], [14, 15], [15, 16], // Ring
    [0, 17], [17, 18], [18, 19], [19, 20], // Pinky
    [5, 9], [9, 13], [13, 17], // Knuckle connector line for hand baseline shape
  ];

  const isPointHighlighted = (id: number) => {
    if (hoveredNode === id) return true;
    if (hoveredGroup) {
      const activeGroup = groups.find(g => g.name === hoveredGroup);
      if (activeGroup && activeGroup.ids.includes(id)) return true;
    }
    return false;
  };

  const getActivePointInfo = () => {
    if (hoveredNode !== null) {
      return landmarks.find(l => l.id === hoveredNode);
    }
    return null;
  };

  const activePoint = getActivePointInfo();

  return (
    <div className={styles.landmarkWrapper} id="landmark-viz">
      <div className={styles.gridContainer}>
        {/* Left Side: Interactive SVG */}
        <div className={styles.visualizerPane}>
          <div className={styles.svgWrapper}>
            {/* Technical grid backdrop */}
            <div className={styles.gridBackdrop}></div>
            
            <svg 
              viewBox="0 0 400 500" 
              className={styles.handSvg}
              aria-label="Interactive 21-point hand landmark topology diagram"
            >
              {/* Subtle hand outline contour */}
              <path
                d="M 175,460 C 130,440 90,390 70,350 C 40,290 35,270 45,260 C 55,250 70,265 85,290 C 110,230 115,150 112,130 C 110,110 102,90 102,88 C 102,85 106,85 110,95 C 115,115 128,170 135,225 C 175,160 185,110 188,90 C 190,70 192,55 195,55 C 198,55 200,70 202,90 C 205,110 215,160 255,225 C 262,170 275,115 280,95 C 284,85 288,85 288,88 C 288,90 280,110 278,130 C 275,150 280,230 305,290 C 320,265 335,250 345,260 C 355,270 350,290 320,350 C 300,390 260,440 215,460 Z"
                className={styles.handSilhouette}
              />
              
              {/* Bone connections */}
              {connections.map(([start, end], idx) => {
                const ptStart = landmarks.find(l => l.id === start);
                const ptEnd = landmarks.find(l => l.id === end);
                if (!ptStart || !ptEnd) return null;
                
                const isHighlighted = isPointHighlighted(start) && isPointHighlighted(end);
                
                return (
                  <line
                    key={`line-${idx}`}
                    x1={ptStart.x}
                    y1={ptStart.y}
                    x2={ptEnd.x}
                    y2={ptEnd.y}
                    className={`${styles.boneLine} ${isHighlighted ? styles.boneHighlighted : ""}`}
                  />
                );
              })}

              {/* Landmark nodes */}
              {landmarks.map((landmark) => {
                const isHighlighted = isPointHighlighted(landmark.id);
                
                // Color node according to group
                let colorClass = styles.nodeWrist;
                if (landmark.id >= 1 && landmark.id <= 4) colorClass = styles.nodeThumb;
                else if (landmark.id >= 5 && landmark.id <= 8) colorClass = styles.nodeIndex;
                else if (landmark.id >= 9 && landmark.id <= 12) colorClass = styles.nodeMiddle;
                else if (landmark.id >= 13 && landmark.id <= 16) colorClass = styles.nodeRing;
                else if (landmark.id >= 17 && landmark.id <= 20) colorClass = styles.nodePinky;

                return (
                  <g key={`group-node-${landmark.id}`}>
                    {/* Interactive hover target (larger radius for easy touching) */}
                    <circle
                      cx={landmark.x}
                      cy={landmark.y}
                      r="12"
                      className={styles.hoverTarget}
                      onMouseEnter={() => setHoveredNode(landmark.id)}
                      onMouseLeave={() => setHoveredNode(null)}
                    />
                    
                    {/* Visual node */}
                    <circle
                      cx={landmark.x}
                      cy={landmark.y}
                      r={isHighlighted ? "6" : "4.5"}
                      className={`${styles.nodeCircle} ${colorClass} ${isHighlighted ? styles.nodeActive : ""}`}
                    />
                    
                    {/* Subtle label number */}
                    <text
                      x={landmark.x + 10}
                      y={landmark.y + 4}
                      className={`${styles.nodeText} ${isHighlighted ? styles.textActive : ""}`}
                    >
                      {landmark.id}
                    </text>
                  </g>
                );
              })}
            </svg>
            
            <div className={styles.diagramCaption}>
              21-point hand landmark topology — reference visualization
            </div>
          </div>
        </div>

        {/* Right Side: Keypoint Details / Interactive List */}
        <div className={styles.infoPane}>
          <div className={styles.paneTitle}>
            <span className={styles.technicalTag}>SPECIFICATION</span>
            <h3>Anatomy Keypoints</h3>
            <p>Hover over the categories or individual coordinates to visualize MediaPipe joints.</p>
          </div>

          {/* Group Hovers */}
          <div className={styles.groupsContainer}>
            {groups.map((group) => (
              <div
                key={group.name}
                className={`${styles.groupCard} ${hoveredGroup === group.name ? styles.groupCardActive : ""}`}
                onMouseEnter={() => setHoveredGroup(group.name)}
                onMouseLeave={() => setHoveredGroup(null)}
              >
                <div className={styles.groupHeader}>
                  <span 
                    className={styles.colorDot} 
                    style={{ backgroundColor: group.color }}
                  ></span>
                  <h4>{group.name}</h4>
                </div>
                <p className={styles.groupDesc}>{group.description}</p>
              </div>
            ))}
          </div>

          {/* Dynamic Details Box */}
          <div className={styles.detailsBox}>
            {activePoint ? (
              <div className={styles.detailsContent}>
                <div className={styles.detailsHeader}>
                  <span className={styles.pointIndex}>ID {activePoint.id}</span>
                  <h4>{activePoint.name}</h4>
                </div>
                <p>{activePoint.description}</p>
                <div className={styles.coordinatesLabel}>
                  Normalized Space Mapping: <span className={styles.monoValue}>X: {(activePoint.x/400).toFixed(3)}, Y: {(activePoint.y/500).toFixed(3)}</span>
                </div>
              </div>
            ) : (
              <div className={styles.detailsPlaceholder}>
                <p>Hover over any landmark node in the diagram to inspect its anatomical definition and spatial properties.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
