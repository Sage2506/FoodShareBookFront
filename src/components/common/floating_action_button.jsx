import React from 'react';
import { LinkContainer } from "react-router-bootstrap";
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';

const fabSx = {
  m: 1,
  backgroundColor: '#007bff',
  top: 'auto',
  right: 20,
  bottom: 20,
  left: 'auto',
  position: 'fixed',
};

export const FloatingActionButtonPlus = (props) => (
  <LinkContainer to={props.link}>
    <Fab color='primary' aria-label="add" sx={fabSx}>
      <AddIcon />
    </Fab>
  </LinkContainer>
);

export default FloatingActionButtonPlus;
