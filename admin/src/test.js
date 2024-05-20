import React from 'react';

function MyComponent() {
  // An array of items to render
  const items = ['Apple', 'Banana', 'Orange'];

  // Array to store JSX elements
  const elements = [];

  // Loop through items and create JSX elements
  for (let i = 0; i < items.length; i++) {
    // Using index as key is fine for static items, but for dynamic lists, it's better to use a unique identifier.
    elements.push(<li key={i}>{items[i]}</li>);
  }

  return (
    <div>
      <h1>Fruits List</h1>
      <ul>
        {elements}
      </ul>
    </div>
  );
}

export default MyComponent;