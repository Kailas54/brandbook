import React from "react";

const BrandBookLayout = () => {
  return (
    <div style={styles.container}>
      <div style={styles.glow}></div>
    </div>
  );
};

const styles = {
  container: {
    height: "100px",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#000", // page background
    overflow: "hidden", // hides any box edges
  },

  glow: {
    position: "absolute",
    width: "400px",
    height: "400px",
    background: `
      radial-gradient(
        circle,
        rgba(5, 134, 112, 0.8) 0%,
        rgba(4, 123, 103, 0.4) 40%,
        rgba(3, 3, 3, 0.1) 70%,
        rgba(0, 0, 0, 0) 100%
      )
    `,
    top: "215%",
    left: "-40px",
    transform: "translate(-50%, -50%)", // perfect centering
    pointerEvents: "none",
  },
};

export default BrandBookLayout;
