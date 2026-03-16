// Create the NestedButtons component
function NestedButtons() {
  // Make a function for the outer container click
  const handleOuterClick = () => {
    // Show a message when the outer container is clicked
    alert("Outer container clicked!");
  };

  // Make a function for the inner button click
  const handleInnerClick = (e) => {
    // Stop the click event from moving to the parent element
    e.stopPropagation();

    // Show a message when only the inner button is clicked
    alert("Inner button clicked!");
  };

  // Return the nested elements to the page
  return (
    // Outer container with its own click handler
    <div className="outer-box" onClick={handleOuterClick}>
      {/* Title text inside the outer container */}
      <h2>Event Propagation Demo</h2>

      {/* Small instructions for the user */}
      <p>Click the outer box or the inner button.</p>

      {/* Inner button with stopPropagation */}
      <button className="inner-btn" onClick={handleInnerClick}>
        Click Inner Button
      </button>
    </div>
  );
}

// Export the component so it can be used in App.jsx
export default NestedButtons;