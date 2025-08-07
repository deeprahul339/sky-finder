import { Autocomplete, TextField, InputAdornment } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";

const LocationInput = ({
  label = "Location",
  placeholder = "",
  options = [],
  value,
  onChange,
}) => {
  const handleInputChange = (event, newInputValue, reason) => {
    if (reason === "input") {
      onChange(newInputValue || "");
    }
  };

  const handleChange = (event, newValue) => {
    if (typeof newValue === "string") {
      onChange(newValue);
    } else if (newValue?.label) {
      onChange(newValue.label); // or newValue.skyId if you want
    } else {
      onChange("");
    }
  };

  return (
    <Autocomplete
      freeSolo
      options={options || []}
      value={value || ""}
      onChange={handleChange}
      inputValue={value || ""}
      onInputChange={handleInputChange}
      getOptionLabel={(option) =>
        typeof option === "string" ? option : option.label
      }
      renderInput={(params) => (
        <TextField
          sx={{ width: "200px" }}
          {...params}
          label={label}
          placeholder={placeholder}
          size="small"
          InputProps={{
            ...params.InputProps,
            startAdornment: (
              <InputAdornment position="end">
                <LocationOnIcon />
              </InputAdornment>
            ),
          }}
        />
      )}
    />
  );
};

export default LocationInput;
