import { TextField } from '@mui/material';

export default function FormField({
  label, name, type = 'text', value, error, onChange, placeholder = '', multiline = false, rows = 4, required = false
}) {
  return (
    <TextField
      id={`order-${name}`}
      label={label}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      error={Boolean(error)}
      helperText={error || ' '}
      fullWidth
      required={required}
      multiline={multiline}
      rows={multiline ? rows : undefined}
      autoComplete={name === 'name' ? 'name' : name === 'email' ? 'email' : name === 'phone' ? 'tel' : undefined}
    />
  );
}
