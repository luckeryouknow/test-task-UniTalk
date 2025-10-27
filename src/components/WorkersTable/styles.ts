import {Checkbox, Paper, styled, TableCell, TableContainer, TextField} from "@mui/material";

export const StyledPaper = styled(Paper)`
  margin-top: 16px;
`

export const StyledTableCell = styled(TableCell)`
  font-weight: 600;
  font-size: 14px;
  color: #292424;
`

export const StyledCheckbox = styled(Checkbox)`
  &.Mui-checked {
      color: #F04259;
  }
`

export const StyledTableContainer = styled(TableContainer)`
  margin-top: 16px;
`
export const StyledTextField = styled(TextField)`
  width: 380px;
`