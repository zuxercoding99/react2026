function Spinner({ size = 40, color = "#3498db" }) {
  const spinnerStyle = {
    width: size,
    height: size,
    border: `${size / 8}px solid #e0e0e0`,
    borderTop: `${size / 8}px solid ${color}`,
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  };

  return (
    <>
      <div style={spinnerStyle} />
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </>
  );
}

export default Spinner;
