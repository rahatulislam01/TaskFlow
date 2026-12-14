import React from 'react';

const InputField = ({ type, name, id, placeholder, value, onChange, minLength, maxLength, regex, ...props }) => {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-slate-700">
        {props.label || name.charAt(0).toUpperCase() + name.slice(1)}
      </label>
      <input
        id={id}
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        minLength={minLength || 2}
        maxLength={maxLength || 50}
        {...props}
        className="h-12 w-full rounded-lg border border-slate-200 px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
      />
    </div>
  );
};

export default InputField;
