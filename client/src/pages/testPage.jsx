import React, { useState } from "react";
import { Grid, TextField, Typography } from "@mui/material";
import { MultiSelectAll } from "../components/MultiSelectAll";

// const Selection = () => {
export const TestPage = () => {
  const initialValue = [{ label: "Anglais", value: "1" }];

  const departmentNames = [
    { label: "Anglais", value: "1" },
    { label: "Français", value: "2" },
    { label: "Arabe", value: "3" },
  ];

  const getTextBoxInputValue = (input) => {
    return input.map((item) => item.label).join(", ");
  };

  const [currentSelection, setCurrentSelection] = useState(
    getTextBoxInputValue(initialValue)
  );

  console.log(currentSelection);

  const handleSelectionChange = (result) => {
    const valueToSave = result.map((item) => item.label).join(", ");
    setCurrentSelection(valueToSave);
  };

  return (
    <Grid container flexDirection="column" alignItems="center">
      <Grid item xs={12} sx={{ p: 2 }}>
        <MultiSelectAll
          sx={{ maxheight: "700px" }}
          items={departmentNames}
          selectAllLabel="Select All"
          value={initialValue}
          onChange={handleSelectionChange}
        />
      </Grid>

      <Grid item xs={12} sx={{ p: 2 }}>
        <Typography>Selected items:</Typography>

        <TextField sx={{ width: "450px" }} value={currentSelection} />
      </Grid>
    </Grid>
  );
};

/******************************************************** */

// import React, { useRef } from "react";
// import {
//   makeStyles,
//   InputLabel,
//   MenuItem,
//   FormControl,
//   ListItemText,
//   Checkbox,
//   Select,
//   Input,
// } from "@material-ui/core";

// const useStyles = makeStyles((theme) => ({
//   formControl: {
//     margin: theme.spacing(1),
//     minWidth: 120,
//     maxWidth: 300,
//   },
//   chips: {
//     display: "flex",
//     flexWrap: "wrap",
//   },
//   chip: {
//     margin: 2,
//   },
//   noLabel: {
//     marginTop: theme.spacing(3),
//   },
// }));

// const ITEM_HEIGHT = 48;
// const ITEM_PADDING_TOP = 8;
// const MenuProps = {
//   PaperProps: {
//     style: {
//       maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
//       width: 250,
//     },
//   },
// };

// const names = ["Oliver Hansen", "Van Henry", "April Tucker"];

// export const TestPage = () => {
//   const classes = useStyles();
//   const [personName, setPersonName] = React.useState([]);
//   const inputLabel = useRef(null);

//   const handleChange = (event) => {
//     setPersonName(event.target.value);
//   };

//   return (
//     <div>
//       <FormControl className={classes.formControl}>
//         <InputLabel ref={inputLabel} id="demo-mutiple-checkbox-label">
//           Tag
//         </InputLabel>
//         <Select
//           labelId="demo-mutiple-checkbox-label"
//           id="demo-mutiple-checkbox"
//           multiple
//           value={personName}
//           onChange={handleChange}
//           input={<Input />}
//           renderValue={(selected) => selected.join(", ")}
//           MenuProps={MenuProps}
//         >
//           {names.map((name) => (
//             <MenuItem key={name} value={name}>
//               <Checkbox checked={personName.indexOf(name) > -1} />
//               <ListItemText primary={name} />
//             </MenuItem>
//           ))}
//         </Select>
//       </FormControl>{" "}
//     </div>
//   );
// };
