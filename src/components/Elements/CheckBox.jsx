import React from "react";

function CheckBox(props) {
  const { label, name, id, ...rest } = props;

  return (
    <div className="mb-3">
      <input
        type="checkbox"
        className="text-sm accent-primary"
        name={name}
        id={id || name}
        {...rest}
      />
      <label htmlFor={id || name} className="text-sm text-gray-01 ml-6">
        {label}
      </label>
    </div>
  );
}

export default CheckBox;
